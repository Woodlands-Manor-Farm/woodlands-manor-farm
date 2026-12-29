import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "@/components/marketing/marketing.module.css";
import { Faq } from "@/components/seo/faq";
import { SITE } from "@/lib/constants/seo";
import { BOOK_HREF } from "@/lib/constants/nav";
import { CAMP_BED_NOTE, TOTAL_GUEST_CAPACITY } from "@/lib/constants/properties";

type Experience = {
  img: string;
  alt: string;
  type: string;
  name: string;
  body: string;
  detail: string;
  link?: { href: string; label: string };
};

const EXPERIENCES: Experience[] = [
  {
    img: "/images/farm/feeding-goats.jpg",
    alt: "Children feeding the pygmy goats at Woodlands",
    type: "Free with every stay",
    name: "Feed the Animals tour",
    body: "Join Ruth on Wednesdays at 8am or Sundays at 8.30am to meet the alpacas, ponies, pigs, sheep, rabbits and chickens. Free for all guests; please book in advance.",
    detail: "Wed 8am · Sun 8.30am · Advance booking",
    link: { href: "/on-the-farm/", label: "Meet all the animals & watch the video" },
  },
  {
    img: "/images/farm/meadow-woodlands-sign.jpg",
    alt: "The Woodland Walk sign and gate at Woodlands Manor Farm",
    type: "For walkers and groups",
    name: "Walking holidays",
    body: "Walk through our woods and down the Coombe Valley to the coast, straight from the farm gate. We welcome walking groups, with a bed each for up to 36.",
    detail: "All year · Group discounts",
    link: { href: "/walking-holidays-bude/", label: "See walks and group stays" },
  },
  {
    img: "/images/farm/lulu-pony.jpg",
    alt: "Grooming Lulu the mini Shetland pony",
    type: "Outdoors",
    name: "Pony experience",
    body: "Half an hour grooming, leading and brushing Lulu. £25 per half-hour, for ages 3 and above, up to two children per session. Available all year; please book in advance.",
    detail: "£25 per half hour · Ages 3+ · Book in advance",
    link: { href: "/on-the-farm/", label: "See the farm & its animals" },
  },
  {
    img: "/images/home/c2909c0800e4042d.jpg",
    alt: "Indoor heated swimming pool",
    type: "Wellness",
    name: "Pool sessions",
    body: "Heated indoor pool kept at 30°C all year, ready whatever the weather or season. Open 8am–8pm daily, free for all guests.",
    detail: "8am–8pm daily · Free for guests",
    link: { href: "/about-woodlands-manor-farm-holiday-cottages-with-a-pool/", label: "About the pool" },
  },
  {
    img: "/images/farm/bluebell-woodland.jpg",
    alt: "Bluebells carpeting the ancient woodland at Woodlands Manor Farm",
    type: "Free with every stay",
    name: "Wander our ancient woodland",
    body: "A broadleaved ancient woodland, officially recognised by the Woodland Trust, tumbles down the valley on the farm. Follow the old rides beneath oak, beech and ash, past disused quarries and a historic hazel coppice, down to a fern-fringed stream, and in April and May a carpet of bluebells.",
    detail: "Free to explore · Bluebells April to May",
    link: { href: "/on-the-farm/", label: "More about life on the farm" },
  },
  {
    img: "/images/bude/surf-lesson-bude.jpg",
    alt: "Children learning to surf on the waves at Bude, Cornwall",
    type: "Adventure",
    name: "Surfing & outdoor adventure",
    body: "We will arrange the right instructors to fit your needs, private or larger groups, families or more experienced surfers. We have the local knowledge to ensure you have a fabulous time.",
    detail: "All abilities · Advance booking required",
  },
  {
    img: "/images/blog-template/dcf926b3c1174be3.jpg",
    alt: "Yoga retreat at Woodlands",
    type: "Wellness retreat",
    name: "Yoga & wellness retreats",
    body: "Talk to Woodlands and we can advise you on the best places for pottery, art, glass and jewellery workshops, as well as yoga, Pilates or open-water swimming locations. Get in touch with Ruth and Andy to arrange.",
    detail: "Weekend dates · Enquire",
  },
];

export const metadata: Metadata = {
  title: "Exclusive-Use Hire & Farm Experiences in Cornwall",
  description:
    "Hire the whole of Woodlands Manor Farm exclusively for a big family reunion, milestone birthday or celebration in Bude, Cornwall, seven cottages and two yurts with pool and games room, plus guest experiences like the Feed the Animals tour, pony sessions and surfing.",
  alternates: { canonical: "/experiences-weddings-events/" },
};

export default function Page() {
  return (
    <>
      <section className={styles.hero}>
        <Image
          src="/images/home/farm-courtyard-cottages.jpg"
          alt="The farm courtyard and cottages at Woodlands Manor Farm, available for exclusive-use hire"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 50%" }}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroSplit}>
          <div className={styles.heroLeft}>
            <p className={styles.heroEyebrow}>The whole farm, or just the extras</p>
            <h1>
              Exclusive-use hire
              <br />
              <em>&amp; farm experiences</em>
            </h1>
            <p>
              Book the entire farm for a big family gathering or celebration, or add a pony
              session, surf lesson or the free Feed the Animals tour to your stay.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.eyebrow}>What we offer</p>
        <h2 className={styles.sectionTitle}>
          Things to <em>do here</em>
        </h2>
        <p className={styles.sectionLead}>
          Some are free with every stay (the Feed the Animals tour, pool sessions). Others are
          bookable add-ons (pony experiences, surfing, retreats). Please book animal experiences
          and other experiences in advance, including activities arranged through our partners.
        </p>

        <div className={styles.experienceGrid}>
          {EXPERIENCES.map((e) => (
            <article key={e.name} className={styles.expCard}>
              <div className={styles.expCardImg}>
                <Image src={e.img} alt={e.alt} fill sizes="(min-width: 900px) 33vw, 100vw" />
              </div>
              <div className={styles.expCardBody}>
                <div className={styles.expType}>{e.type}</div>
                <div className={styles.expName}>{e.name}</div>
                <p className={styles.expBody}>{e.body}</p>
                <div className={styles.expDetail}>{e.detail}</div>
                {e.link ? (
                  <Link
                    href={e.link.href}
                    style={{
                      display: "inline-block",
                      marginTop: 12,
                      fontSize: 14,
                      color: "var(--color-violet)",
                      textDecoration: "underline",
                      textUnderlineOffset: 2,
                    }}
                  >
                    {e.link.label} →
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`} style={{ maxWidth: "none" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <p className={`${styles.eyebrow} ${styles.eyebrowLight}`}>Exclusive use</p>
          <h2 className={`${styles.sectionTitle} ${styles.sectionTitleLight}`}>
            Take the whole farm, <em>just for your group</em>
          </h2>
          <p className={`${styles.sectionLead} ${styles.sectionLeadLight}`}>
            Big family reunions, milestone birthdays and special celebrations, book the entire
            farm exclusively for up to {TOTAL_GUEST_CAPACITY} guests across seven cottages and two
            yurts, with the pool, games room, fields and animals all to yourselves. {CAMP_BED_NOTE}{" "}
            Whole-farm dates are limited and book up well ahead, especially in summer and the
            school holidays, so do get in touch early with your dates. We have also hosted a
            wedding here and can occasionally accommodate one when the calendar allows, just ask.
          </p>
          <Link
            href={`mailto:${SITE.contact.email}?subject=Exclusive use enquiry`}
            className={styles.btnPrimary}
            style={{ marginTop: 16, display: "inline-block" }}
          >
            Email the team
          </Link>
        </div>
      </section>

      <Faq
        eyebrow="Good to know"
        heading="Exclusive-use hire: your questions answered"
        items={[
          {
            q: "Can we hire the whole of Woodlands Manor Farm?",
            a: `Yes. For exclusive use you take all seven cottages and both yurts, sleeping up to ${TOTAL_GUEST_CAPACITY} guests, with the heated indoor pool, games room, playing field, woodland and the farm animals all to your group. Whole-farm dates are limited, so book as far ahead as you can.`,
          },
          {
            q: "What size group suits exclusive use?",
            a: `Anything from a large family holiday to a reunion, milestone birthday or special celebration. We sleep up to ${TOTAL_GUEST_CAPACITY} across the cottages and yurts. ${CAMP_BED_NOTE}`,
          },
          {
            q: "How far ahead should we book exclusive use?",
            a: "As early as possible. We are a busy working farm and often booked up well in advance, particularly for summer and the school holidays, and whole-farm availability is limited, so early dates give you the best chance.",
          },
          {
            q: "Do you host weddings?",
            a: "We have hosted one wedding and can occasionally accommodate one when whole-farm dates line up. It is rare, because a wedding needs both a specific date and the whole farm free, but if you are flexible on dates do get in touch and we will see what is possible.",
          },
          {
            q: "What is included in an exclusive-use booking?",
            a: "Every cottage and yurt, the heated indoor pool kept at 30°C all year, the games room, playing field, woodland walks and the farm animals, including Ruth's free Feed the Animals tour.",
            link: { href: "/on-the-farm/", label: "See life on the farm" },
          },
        ]}
      />

      <section className={styles.finalCta}>
        <h2>
          Plan something <em>memorable</em>
        </h2>
        <p>Book a stay, or call to discuss exclusive-use hire or a custom experience.</p>
        <div className={styles.finalCtaButtons}>
          <Link href={BOOK_HREF} className={styles.btnWhite}>
            Check availability
          </Link>
          <a href={`tel:${SITE.contact.phone}`} className={styles.btnGhost}>
            Call {SITE.contact.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}
