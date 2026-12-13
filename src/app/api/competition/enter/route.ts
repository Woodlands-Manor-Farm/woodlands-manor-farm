import { EMAIL_PATTERN, formResponse, getBrevoEnvironment, readFormRequest, textField } from "@/lib/server/brevo";
import { scoreGuesses, type GuessMap } from "@/lib/competition-key";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Brevo list for the competition. Not secret (the newsletter route hard-codes
// list 3 the same way). TODO: set this to the list Ruth creates in Brevo
// ("Christmas Competition 2026"). The winner is drawn at random from this list.
const LIST_ENTRANTS = 0;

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

  if (!fullName || !email || !EMAIL_PATTERN.test(email)) {
    return formResponse({ error: "Please enter your name and a valid email address." }, 400);
  }
  if (!consent) {
    return formResponse({ error: "Please tick the box to enter and receive news from Woodlands." }, 400);
  }

  // Score the guesses (just for a fun "you got X/7" reveal — winning is a random
  // draw, so correctness does not affect eligibility).
  const { correct, total } = scoreGuesses(guesses);

  const firstName = fullName.split(/\s+/)[0] ?? fullName;
  const lastName = fullName.split(/\s+/).slice(1).join(" ");
  const phone = phoneRaw ? normalisePhone(phoneRaw) : null;

  const env = await getBrevoEnvironment();
  if (!env.BREVO_API_KEY) {
    // No provider configured (e.g. local preview): accept the entry so the game works.
    return formResponse({ ok: true, correct, total, saved: false });
  }

  const listIds = LIST_ENTRANTS ? [LIST_ENTRANTS] : undefined;
  const fullAttrs: Record<string, string> = { FIRSTNAME: firstName, LASTNAME: lastName };
  if (phone) fullAttrs.SMS = phone;

  function createContact(attrs: Record<string, string>) {
    return fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": env.BREVO_API_KEY!, "Content-Type": "application/json" },
      body: JSON.stringify({ email, attributes: attrs, listIds, updateEnabled: true }),
      signal: AbortSignal.timeout(10000),
    });
  }

  try {
    let res = await createContact(fullAttrs);
    // If Brevo rejects the phone format, retry once with just the name fields.
    if (!res.ok && phone) res = await createContact({ FIRSTNAME: firstName, LASTNAME: lastName });
    const saved = res.ok;
    if (!saved) console.error("Brevo competition entry failed", res.status);
    return formResponse({ ok: true, correct, total, saved });
  } catch {
    return formResponse({ ok: true, correct, total, saved: false });
  }
}
