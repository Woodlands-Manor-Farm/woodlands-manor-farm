"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { COTTAGES, TREES, TOTAL_TREES } from "@/lib/competition";
import styles from "./competition.module.css";

type Results = Record<string, boolean>;

export function TreeMatchGame() {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const [guesses, setGuesses] = useState<Record<number, string>>({});
  const [results, setResults] = useState<Results | null>(null);
  const [checking, setChecking] = useState(false);
  const [checkError, setCheckError] = useState<string | null>(null);

  // Entry form
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [entering, setEntering] = useState(false);
  const [entered, setEntered] = useState<null | { fullHouse: boolean; correct: number; total: number }>(null);
  const [enterError, setEnterError] = useState<string | null>(null);

  const answeredCount = useMemo(
    () => TREES.filter((t) => guesses[t.door]).length,
    [guesses],
  );
  const allAnswered = answeredCount === TOTAL_TREES;
  const correctCount = results ? Object.values(results).filter(Boolean).length : 0;
  const fullHouse = results != null && correctCount === TOTAL_TREES;

  function pick(door: number, cottage: string) {
    setGuesses((g) => ({ ...g, [door]: cottage }));
    // Clear the tick/cross for this door when they change their mind.
    setResults((r) => {
      if (!r) return r;
      const next = { ...r };
      delete next[String(door)];
      return next;
    });
  }

  async function checkAnswers() {
    setChecking(true);
    setCheckError(null);
    try {
      const res = await fetch("/api/competition/check", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ guesses }),
      });
      if (!res.ok) throw new Error("check failed");
      const data = await res.json();
      setResults(data.results as Results);
    } catch {
      setCheckError("Sorry, something went wrong checking your answers. Please try again.");
    } finally {
      setChecking(false);
    }
  }

  async function submitEntry(e: React.FormEvent) {
    e.preventDefault();
    setEntering(true);
    setEnterError(null);
    try {
      const res = await fetch("/api/competition/enter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ fullName, email, phone, consent, guesses }),
      });
      const data = await res.json();
      if (!res.ok) {
        setEnterError(data?.error ?? "Sorry, something went wrong. Please try again.");
        return;
      }
      setEntered({ fullHouse: data.fullHouse, correct: data.correct, total: data.total });
    } catch {
      setEnterError("Sorry, something went wrong sending your entry. Please try again.");
    } finally {
      setEntering(false);
    }
  }

  return (
    <div>
      {/* Progress */}
      <div className={styles.progress}>
        <span>
          <strong>{answeredCount}</strong> / {TOTAL_TREES} doors matched
        </span>
        {results && (
          <span className={fullHouse ? styles.progressWin : undefined}>
            {fullHouse ? "🎉 All correct!" : `${correctCount} / ${TOTAL_TREES} correct so far`}
          </span>
        )}
      </div>

      {/* Advent grid */}
      <div className={styles.grid}>
        {TREES.map((tree) => {
          const isOpen = open[tree.door];
          const result = results?.[String(tree.door)];
          const stateClass =
            result === true ? styles.doorCorrect : result === false ? styles.doorWrong : "";
          return (
            <div key={tree.door} className={`${styles.door} ${stateClass}`}>
              {!isOpen ? (
                <button
                  type="button"
                  className={styles.doorFront}
                  onClick={() => setOpen((o) => ({ ...o, [tree.door]: true }))}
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
                    {result === true && <span className={`${styles.badge} ${styles.badgeOk}`}>✓</span>}
                    {result === false && <span className={`${styles.badge} ${styles.badgeNo}`}>✗</span>}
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

      {/* Check */}
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.btnCheck}
          disabled={!allAnswered || checking}
          onClick={checkAnswers}
        >
          {checking ? "Checking…" : "Check my answers"}
        </button>
        {!allAnswered && (
          <p className={styles.hint}>Open all seven doors and choose a cottage for each to check your answers.</p>
        )}
        {checkError && <p className={styles.error}>{checkError}</p>}
        {results && !fullHouse && (
          <p className={styles.hint}>
            Not quite! Only entries with all seven correct go into the prize draw — tweak your answers and try
            again. (You can still enter below with your current answers.)
          </p>
        )}
      </div>

      {/* Entry form */}
      {allAnswered && !entered && (
        <form className={styles.form} onSubmit={submitEntry}>
          <h3 className={styles.formTitle}>
            {fullHouse ? "You've matched all seven! Enter the draw 🎄" : "Enter the prize draw"}
          </h3>
          <p className={styles.formLead}>
            Pop your details in below to enter. The winner will be drawn at random from all entries with all seven
            correct.
          </p>
          <div className={styles.fieldRow}>
            <label className={styles.field}>
              Full name
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                autoComplete="name"
              />
            </label>
            <label className={styles.field}>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </label>
          </div>
          <label className={styles.field}>
            Phone <span className={styles.optional}>(optional — so we can reach you quickly if you win)</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
            />
          </label>
          <label className={styles.consent}>
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
            <span>
              I&rsquo;m 18 or over and happy to receive news and offers from Woodlands Manor Farm. I&rsquo;ve read the{" "}
              <a href="#terms">competition terms</a> and{" "}
              <a href="/privacy/" target="_blank" rel="noreferrer">privacy policy</a>. You can unsubscribe any time.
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
          <h3>Thank you, you&rsquo;re entered! 🎄</h3>
          {entered.fullHouse ? (
            <p>
              You matched all seven trees correctly — you&rsquo;re in the draw for {" "}
              <strong>three nights in a yurt for four</strong>. Good luck! We&rsquo;ll be in touch if you win.
            </p>
          ) : (
            <p>
              You scored <strong>{entered.correct}/{entered.total}</strong>. You&rsquo;re on our list — but only
              all-correct entries go into the prize draw, so do come back and tweak your answers before it closes.
            </p>
          )}
          <p className={styles.thanksShare}>Know someone who&rsquo;d love this? Share it and spread the festive cheer!</p>
        </div>
      )}
    </div>
  );
}
