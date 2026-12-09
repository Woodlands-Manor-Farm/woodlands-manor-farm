import type { Metadata } from "next";
import Link from "next/link";
import { COMPETITION } from "@/lib/competition";
import { TreeMatchGame } from "@/components/competition/tree-match-game";
import styles from "@/components/competition/competition.module.css";

export const metadata: Metadata = {
  title: "Win a Cornish Escape — Match the Tree Christmas Competition",
  description:
    "Play our Christmas 'Match the Tree' game: match each cottage Christmas tree to the right cottage at Woodlands Manor Farm for the chance to win three nights for four in a Cornish yurt.",
  alternates: { canonical: "/win-a-cornish-escape/" },
};

export default function Page() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.heroEyebrow}>Woodlands Manor Farm · Christmas Competition</p>
          <h1 className={styles.heroTitle}>
            Match the Tree,
            <br />
            <em>win a Cornish escape</em>
          </h1>
          <p className={styles.heroBody}>
            Every one of our seven cottages is dressed for Christmas — and every tree is a little different. Match
            each tree to the right cottage, get all seven correct, and you&rsquo;ll be entered to win{" "}
            <strong>{COMPETITION.prize}</strong>.
          </p>
          <p className={styles.heroMeta}>
            Free to enter · Closes {COMPETITION.closesLabel} · Winner announced {COMPETITION.winnerLabel}
          </p>
          <a href="#play" className={styles.heroCta}>
            Play now ↓
          </a>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.eyebrow}>How it works</p>
        <h2 className={styles.sectionTitle}>Three steps to enter</h2>
        <ol className={styles.steps}>
          <li>
            <span className={styles.stepNum}>1</span>
            <div>
              <strong>Open the seven doors.</strong> Behind each is a Christmas tree from one of our cottages.
            </div>
          </li>
          <li>
            <span className={styles.stepNum}>2</span>
            <div>
              <strong>Match each tree to its cottage.</strong> Check your answers as many times as you like — keep
              going until you&rsquo;ve got all seven.
            </div>
          </li>
          <li>
            <span className={styles.stepNum}>3</span>
            <div>
              <strong>Enter your details.</strong> Everyone with all seven correct goes into the draw for a free
              yurt break.
            </div>
          </li>
        </ol>
      </section>

      <section id="play" className={styles.sectionPlay}>
        <p className={styles.eyebrow}>The game</p>
        <h2 className={styles.sectionTitle}>Open a door to begin</h2>
        <TreeMatchGame />
      </section>

      <section className={styles.prize}>
        <p className={`${styles.eyebrow} ${styles.eyebrowLight}`}>The prize</p>
        <h2 className={styles.prizeTitle}>A three-night Cornish yurt break for four</h2>
        <p className={styles.prizeBody}>
          Win three nights for up to four people in one of our cosy Mongolian yurts, with the heated indoor pool,
          the farm animals and the whole of our peaceful valley on your doorstep, two miles from Bude&rsquo;s
          beaches. The perfect way to start your 2027.
        </p>
        <Link href="/yurts/" className={styles.prizeLink}>
          See the yurts →
        </Link>
      </section>

      <section id="terms" className={styles.terms}>
        <p className={styles.eyebrow}>The small print</p>
        <h2 className={styles.sectionTitle}>Competition terms &amp; conditions</h2>
        <ol className={styles.termsList}>
          <li>The promoter is Woodlands Manor Farm Holidays Ltd, Woodford, Bude, Cornwall, EX23 9HT.</li>
          <li>Entry is free and open to residents of the United Kingdom aged 18 or over. One entry per person.</li>
          <li>
            To enter, correctly match all seven Christmas trees to the correct cottages and submit your name, email
            and (optional) contact number via this page.
          </li>
          <li>
            The competition closes at 11:59pm on {COMPETITION.closesLabel}. The winner will be drawn at random from
            all entries with all seven correct answers and notified by {COMPETITION.winnerLabel}.
          </li>
          <li>
            The prize is {COMPETITION.prize}, subject to availability and on mutually agreed dates, excluding peak
            school-holiday periods. The prize is non-transferable and there is no cash alternative.
          </li>
          <li>
            The winner will be notified by email or phone and must respond within 14 days, or a new winner may be
            drawn.
          </li>
          <li>
            Entrants&rsquo; details will be used to administer the competition and, with consent, to send Woodlands
            Manor Farm news and offers. See our{" "}
            <Link href="/privacy/">privacy policy</Link>. You can unsubscribe at any time.
          </li>
          <li>This competition is not sponsored, endorsed or administered by any social media platform.</li>
        </ol>
      </section>
    </>
  );
}
