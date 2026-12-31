import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Faq } from "@/components/seo/faq";
import {
  AboutSubnav,
  CtaStrip,
  InfoCardGrid,
  InfoHero,
  infoStyles as styles,
} from "@/components/info/info-shell";

export const metadata: Metadata = {
  title: "Holiday Cottages with a Pool in Cornwall, Heated & Indoor",
  description:
    "Holiday cottages with a pool in Cornwall: seven self-catering cottages and two yurts in Bude with a heated indoor pool, kept at 30°C and open 8am–8pm every day of the year, free for every guest.",
  alternates: { canonical: "/about-woodlands-manor-farm-holiday-cottages-with-a-pool/" },
};

export default function AboutPage() {
  return (
    <>
      <InfoHero
        image="/images/about/f768b622b6cab139.jpg"
        alt="About Woodlands Manor Farm"
        eyebrow="Woodlands Manor Farm · Bude, Cornwall"
        title={
          <>
            Holiday cottages with a<br />
            <em>pool, in Cornwall</em>
          </>
        }
        description="Seven self-catering holiday cottages and two yurts in Bude, North Cornwall, all with free use of our heated indoor pool, kept at a warm 30°C and open every day of the year. A 17th-century farm with the warmest welcome in Cornwall."
      />
      <AboutSubnav activeHref="/about-woodlands-manor-farm-holiday-cottages-with-a-pool/" />

      <div className={styles.pageContent}>
        <p className={styles.eyebrow}>Andy &amp; Ruth Peters</p>
        <h2 className={styles.sectionTitle}>
          A farm <em>escape</em> like no other
        </h2>
        <p className={styles.sectionBody}>
          Woodlands Manor Farm is a 17th-century farm set at the top of the Coombe Valley,
          two miles from the North Cornwall coast. Andy and Ruth Peters moved from London in 2019,
         swapping software companies for a life of sunshine, animals and making sure guests
          have the best holiday they&rsquo;ve ever had.{" "}
          <Link href="/bude-holiday-cottages/" style={{ color: "var(--color-violet)" }}>Seven holiday cottages</Link>,{" "}
          <Link href="/yurts/" style={{ color: "var(--color-violet)" }}>two luxury Mongolian yurts</Link>,
          a heated indoor pool kept at a warm 30°C all year, and two miles of coastline on the doorstep.
        </p>
      </div>

      <section className={styles.split}>
        <div className={styles.splitImg}>
          <Image
            src="/images/about/pool-family-swim.webp"
            alt="Families swimming in the heated indoor pool at Woodlands Manor Farm holiday cottages, Bude, Cornwall"
            fill
            sizes="(min-width: 900px) 50vw, 100vw"
          />
        </div>
        <div className={styles.splitContent}>
          <p className={styles.eyebrow}>Heated indoor pool · a warm 30°C all year</p>
          <h2 className={styles.sectionTitle}>
            Holiday cottages with a <em>heated indoor pool</em>
          </h2>
          <p>
            Our indoor pool is the heart of Woodlands, heated to a warm 30°C all year round so
            everyone enjoys a swim, not just the brave. It&rsquo;s open from 8am to 8pm every
            single day of the year, and it&rsquo;s free for every guest: all seven cottages and both yurts
            include full pool access, with no booking or time slots needed.
          </p>
          <p>
            Rainy February half term or blazing August week, the pool means the holiday never
            stops. Morning lengths before breakfast, an afternoon splash with the children, a
            quiet evening swim, it&rsquo;s yours whenever you want it.
          </p>
          <p>
            A few practical notes: the pool&rsquo;s deepest point is 1.8m, and all children
            under 16 must be accompanied by an adult. We email a full set of pool safety rules
            before you arrive, so everyone knows the score before the first swim.
          </p>
          <p className={styles.eyebrow} style={{ marginTop: 24 }}>Pool at a glance</p>
          <ul style={{ margin: "10px 0 0", padding: 0, listStyle: "none" }}>
            {[
              ["Indoor & heated", "a warm 30°C all year round"],
              ["Open every day", "8am to 8pm, 365 days a year"],
              ["Free for all guests", "all 7 cottages & both yurts, no booking or time slots"],
              ["1.8m at the deepest", "under-16s accompanied; full safety rules sent before you arrive"],
              ["Right on site", "a short stroll from your cottage, with parking"],
            ].map(([t, d]) => (
              <li
                key={t}
                style={{ padding: "10px 0", borderBottom: "1px solid rgba(127,151,137,0.18)", fontSize: 15, lineHeight: 1.6 }}
              >
                <strong>{t}</strong> &mdash; {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.split}>
        <div className={styles.splitImg}>
          <Image
            src="/images/about/family-andy-ruth-peters.jpg"
            alt="Andy and Ruth Peters with their daughters and Bailey the dog on the Cornish coast"
            fill
            sizes="(min-width: 900px) 50vw, 100vw"
            style={{ objectFit: "cover", objectPosition: "center 35%" }}
          />
        </div>
        <div className={styles.splitContent}>
          <p className={styles.eyebrow}>Your hosts</p>
          <h2 className={styles.sectionTitle}>
            Andy &amp; <em>Ruth Peters</em>
          </h2>
          <p>
            We moved from London in September 2019, swapping a life running software companies for
            a life in sunny Bude and tourism. We love the change, and our goal is to ensure you
            have the best holiday possible with family and friends, making happy memories that
            last a lifetime.
          </p>
          <p>
            We are always available by phone or email and genuinely love hearing from guests. The
            farm, the animals, the pool, it is all here because we believe you deserve a holiday
            where you never have to worry about a single thing.
          </p>
        </div>
      </section>

      <section className={styles.band}>
        <div className={styles.bandInner}>
          <p className={styles.eyebrow} style={{ textAlign: "center" }}>
            Everything at Woodlands
          </p>
          <h2
            className={styles.sectionTitle}
            style={{ textAlign: "center", marginBottom: 40 }}
          >
            What you&rsquo;ll <em>find here</em>
          </h2>
          <InfoCardGrid
            cards={[
              {
                icon: "🏡",
                title: "7 Holiday Cottages",
                body: "From cosy two-bedroom retreats to the 12-person Manor House. Every cottage is equipped to the highest standard with quality linen, Smart TVs, super-fast WiFi and a welcome basket.",
              },
              {
                icon: "⛺",
                title: "2 Luxury Yurts",
                body: "Budhyn and Fenton, two authentic Mongolian yurts with Nordpeis stoves, super king beds, private kitchens, private shower rooms and Weber BBQs. Glamping at its finest.",
                variant: "violet",
              },
              {
                icon: "🏊",
                title: "Heated Indoor Pool",
                body: "A large heated indoor swimming pool maintained at 30°C year-round, open from 8am to 8pm daily. Free to all guests, no booking required.",
                variant: "gold",
              },
              {
                icon: "🎮",
                title: "Games Room",
                body: "Table tennis, pool, foosball, giant Connect Four, darts and a full soft play area. Perfect for rainy days and evenings in.",
                variant: "dark",
              },
              {
                icon: "🐮",
                title: "Farm Animals",
                body: "Ponies, alpacas, pygmy goats, Kune Kune pigs, sheep, rabbits, chickens and Growler the cat. Ruth's free Feed the Animals tour runs on Wednesdays at 8am and Sundays at 8.30am. Please book in advance.",
              },
              {
                icon: "🌿",
                title: "Woodland & Playing Field",
                body: "An ancient bluebell woodland carpeted in April and May, plus a large flat playing field with a proper playground, swings, slide and 5-a-side goals.",
                variant: "violet",
              },
            ]}
          />
        </div>
      </section>

      <Faq
        eyebrow="Good to know"
        heading="Holiday cottages with a pool in Cornwall: your questions"
        items={[
          {
            q: "Do your Cornwall holiday cottages have a swimming pool?",
            a: "Yes. All seven holiday cottages and both yurts at Woodlands Manor Farm in Bude, North Cornwall include free use of our heated indoor swimming pool, with no booking or time slots needed.",
            link: { href: "/bude-holiday-cottages/", label: "Browse our holiday cottages" },
          },
          {
            q: "Is the pool indoor and heated?",
            a: "Yes. It is a large indoor pool heated to a warm 30°C all year, so everyone can enjoy a swim whatever the Cornish weather is doing outside.",
          },
          {
            q: "Is the pool open all year round?",
            a: "Yes. The pool is open from 8am to 8pm every single day of the year, including winter and every school holiday.",
          },
          {
            q: "Is the pool free for guests?",
            a: "Completely free. Pool access is included for every guest staying in any of our cottages or yurts, with no charge and no need to book a slot.",
          },
          {
            q: "Can children use the pool, and how deep is it?",
            a: "Yes, children are very welcome. All children under 16 must be accompanied by an adult, and the pool's deepest point is 1.8m. We email a full set of pool safety rules before you arrive.",
          },
          {
            q: "Are the cottages good for families?",
            a: "Very much so. The heated indoor pool, games room, farm animals and playground make Woodlands a brilliant family base, and the North Cornwall beaches are around ten minutes away.",
            link: { href: "/dog-friendly-holiday-cottages-bude/", label: "Dogs are welcome too" },
          },
        ]}
      />

      <CtaStrip
        title="Ready to book your stay?"
        body="Best price guaranteed when you book direct with Andy and Ruth."
      />
    </>
  );
}
