import { EMAIL_PATTERN, formResponse, getBrevoEnvironment, readFormRequest, textField } from "@/lib/server/brevo";
import { scoreGuesses, type GuessMap } from "@/lib/competition-key";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Brevo list IDs for the competition. Not secret (the newsletter route hard-codes
// list 3 the same way). TODO: set these to the two lists Ruth creates in Brevo:
//   LIST_ENTRANTS   — everyone who enters (the marketing list)
//   LIST_ALL_CORRECT — only entries with all 7 correct (the prize-draw pool)
const LIST_ENTRANTS = 0;
const LIST_ALL_CORRECT = 0;

/** Normalise a UK phone number to E.164 so Brevo accepts it in the SMS field. */
function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/[^\d+]/g, "");
  if (!digits) return null;
  if (digits.startsWith("+")) return digits.length >= 10 ? digits : null;
  if (digits.startsWith("0")) return "+44" + digits.slice(1);
  if (digits.startsWith("44")) return "+" + digits;
  return digits.length >= 10 ? "+" + digits : null;
}

export async function POST(request: Request) {
  const data = await readFormRequest(request);
  if (!data) return formResponse({ error: "Invalid entry." }, 400);

  const fullName = textField(data, "fullName", 100);
  const email = textField(data, "email", 254);
  const phoneRaw = textField(data, "phone", 40);
  const consent = data.consent === true;
  const guesses = (data.guesses && typeof data.guesses === "object" ? data.guesses : {}) as GuessMap;
  const timeSeconds = Number.isFinite(data.timeSeconds) ? Math.max(0, Math.round(Number(data.timeSeconds))) : null;

  if (!fullName || !email || !EMAIL_PATTERN.test(email)) {
    return formResponse({ error: "Please enter your name and a valid email address." }, 400);
  }
  if (!consent) {
    return formResponse({ error: "Please tick the box to enter and receive news from Woodlands." }, 400);
  }

  // Authoritative server-side scoring — never trust a count sent by the browser.
  const { correct, total, fullHouse } = scoreGuesses(guesses);

  const firstName = fullName.split(/\s+/)[0] ?? fullName;
  const lastName = fullName.split(/\s+/).slice(1).join(" ");
  const phone = phoneRaw ? normalisePhone(phoneRaw) : null;

  const env = await getBrevoEnvironment();
  if (!env.BREVO_API_KEY) {
    // No provider configured (e.g. local preview): accept the entry so the game works.
    return formResponse({ ok: true, correct, total, fullHouse, saved: false });
  }

  const listIds: number[] = [];
  if (LIST_ENTRANTS) listIds.push(LIST_ENTRANTS);
  if (fullHouse && LIST_ALL_CORRECT) listIds.push(LIST_ALL_CORRECT);

  // Full attribute set. SMS (phone) and COMP_TIME are optional extras — if the
  // Brevo account doesn't have them, we retry with just the standard name fields
  // so an entry is never lost over an unknown attribute.
  const baseAttrs: Record<string, string> = { FIRSTNAME: firstName, LASTNAME: lastName };
  const fullAttrs: Record<string, string> = { ...baseAttrs };
  if (phone) fullAttrs.SMS = phone;
  if (timeSeconds != null) fullAttrs.COMP_TIME = String(timeSeconds);

  function createContact(attrs: Record<string, string>) {
    return fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": env.BREVO_API_KEY!, "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        attributes: attrs,
        listIds: listIds.length ? listIds : undefined,
        updateEnabled: true,
      }),
      signal: AbortSignal.timeout(10000),
    });
  }

  try {
    let res = await createContact(fullAttrs);
    // If Brevo rejects an optional attribute (phone format / unknown field), retry
    // with just the standard name fields so the entry still lands on the list.
    if (!res.ok && (phone || timeSeconds != null)) res = await createContact(baseAttrs);
    const saved = res.ok;
    if (!saved) console.error("Brevo competition entry failed", res.status);
    return formResponse({ ok: true, correct, total, fullHouse, saved });
  } catch {
    return formResponse({ ok: true, correct, total, fullHouse, saved: false });
  }
}
