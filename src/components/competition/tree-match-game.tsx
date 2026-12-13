"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { COTTAGES, TREES, TOTAL_TREES, COMPETITION } from "@/lib/competition";
import styles from "./competition.module.css";

const SHARE_URL = "https://woodlandsmanorfarm.co.uk/win-a-cornish-escape/";

export function TreeMatchGame() {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const [guesses, setGuesses] = useState<Record<number, string>>({});

  // Entry form
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [entering, setEntering] = useState(false);
  const [entered, setEntered] = useState<null | { correct: number; total: number }>(null);
  const [enterError, setEnterError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const answeredCount = useMemo(() => TREES.filter((t) => guesses[t.door]).length, [guesses]);
  const allAnswered = answeredCount === TOTAL_TREES;

  function openDoor(door: number) {
    setOpen((o) => ({ ...o, [door]: true }));
  }
  function pick(door: number, cottage: string) {
    setGuesses((g) => ({ ...g, [door]: cottage }));
  }

  async function submitEntry(e: React.FormEvent) {
    e.preventDefault();
    setEntering(true);
    setEnterError(null);
    try {
      const res = await fetch("/api/competition/enter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ fullName, email, phone, acceptTerms, marketing, guesses }),
      });
      const data = await res.json();
      if (!res.ok) {
        setEnterError(data?.error ?? "Sorry, something went wrong. Please try again.");
        return;
      }
      setEntered({ correct: data.correct, total: data.total });
    } catch {
      setEnterError("Sorry, something went wrong sending your entry. Please try again.");
    } finally {
      setEntering(false);
    }
  }

  const shareText =
    "I've entered Woodlands Manor Farm's Christmas competition to win a three-night Cornish yurt break — have a go!";
  const waHref = `https://wa.me/?text=${encodeURIComponent(shareText + " " + SHARE_URL)}`;
  const fbHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SHARE_URL)}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  return (
    <div>
      {/* Progress */}
      <div className={styles.progress}>
        <span>
          <strong>{answeredCount}</strong> / {TOTAL_TREES} doors matched
        </span>
        <span className={styles.hintInline}>No peeking — just your best guess! 🎄</span>
      </div>

      {/* Advent grid */}
      <div className={styles.grid}>
        {TREES.map((tree) => {
          const isOpen = open[tree.door];
          return (
            <div key={tree.door} className={styles.door}>
              {!isOpen ? (
                <button
                  type="button"
                  className={styles.doorFront}
                  onClick={() => openDoor(tree.door)}
                  aria-label={`Open door ${tree.door}`}
                >
                  <span className={styles.doorNumber}>{tree.door}</span>
                  <span className={styles.doorHint}>Open the door</span>
                </button>
              ) : (
                <div className={styles.doorOpen}>
                  <div className={styles.doorImg}>
                    <Image
                      src={tree.img}
                      alt={`Christmas tree number ${tree.door}`}
                      fill
                      sizes="(min-width: 900px) 30vw, 90vw"
                      style={{ objectFit: "cover" }}
                    />
                    <span className={styles.doorBadgeNum}>{tree.door}</span>
                  </div>
                  <label className={styles.doorLabel}>
                    Which cottage?
                    <select
                      className={styles.select}
                      value={guesses[tree.door] ?? ""}
                      onChange={(e) => pick(tree.door, e.target.value)}
                    >
                      <option value="">Choose a cottage…</option>
                      {COTTAGES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!allAnswered && !entered && (
        <p className={styles.hint}>Open all seven doors and choose a cottage for each, then enter below.</p>
      )}

      {/* Entry form */}
      {allAnswered && !entered && (
        <form className={styles.form} onSubmit={submitEntry}>
          <h3 className={styles.formTitle}>All seven matched — enter the draw 🎄</h3>
          <p className={styles.formLead}>
            Pop your details in below and you&rsquo;re in. The winner is drawn at random, and we&rsquo;ll reveal the
            correct answers when we announce it on {COMPETITION.winnerLabel}.
          </p>
          <div className={styles.fieldRow}>
            <label className={styles.field}>
              Full name
              <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required autoComplete="name" />
            </label>
            <label className={styles.field}>
              Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            </label>
          </div>
          <label className={styles.field}>
            Phone <span className={styles.optional}>(optional — so we can reach you quickly if you win)</span>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
          </label>
          <label className={styles.consent}>
            <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} required />
            <span>
              I&rsquo;m 18 or over and accept the <a href="#terms">competition terms</a> and{" "}
              <a href="/privacy/" target="_blank" rel="noreferrer">privacy policy</a>. <em>(required)</em>
            </span>
          </label>
          <label className={styles.consent}>
            <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
            <span>
              Yes please, keep me up to date with news and offers from Woodlands Manor Farm. You can unsubscribe any
              time. <em>(optional)</em>
            </span>
          </label>
          {enterError && <p className={styles.error}>{enterError}</p>}
          <button type="submit" className={styles.btnEnter} disabled={entering}>
            {entering ? "Sending…" : "Enter the prize draw"}
          </button>
        </form>
      )}

      {/* Confirmation */}
      {entered && (
        <div className={styles.thanks}>
          <h3>You&rsquo;re in the draw! 🎄</h3>
          <p>
            Thank you — your entry is in. You scored <strong>{entered.correct}/{entered.total}</strong>, but don&rsquo;t
            worry, <strong>every entry has an equal chance</strong>. We&rsquo;ll draw the winner at random and reveal
            the correct answers on {COMPETITION.winnerLabel}. Good luck!
          </p>
          <p className={styles.thanksShare}>Know someone who&rsquo;d love a Cornish escape? Challenge them to have a go!</p>
          <div className={styles.share}>
            <a className={`${styles.shareBtn} ${styles.shareWa}`} href={waHref} target="_blank" rel="noreferrer">
              Share on WhatsApp
            </a>
            <a className={`${styles.shareBtn} ${styles.shareFb}`} href={fbHref} target="_blank" rel="noreferrer">
              Share on Facebook
            </a>
            <button type="button" className={`${styles.shareBtn} ${styles.shareCopy}`} onClick={copyLink}>
              {copied ? "Link copied!" : "Copy link"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
