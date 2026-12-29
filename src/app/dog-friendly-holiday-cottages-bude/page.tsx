import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DOG_POLICY } from "@/lib/constants/dog-policy";
import { Faq } from "@/components/seo/faq";
import {
  CtaStrip,
  InfoCardGrid,
  InfoHero,
  infoStyles as styles,
} from "@/components/info/info-shell";

const BAILEY_PHOTOS = [
  {
    src: "/images/farm/dog-bailey-bluebells.jpg",
    alt: "Bailey, the Woodlands Bernedoodle, in the bluebell woodland",
  },
  {
    src: "/images/farm/dog-bailey-meadow.jpg",
    alt: "Bailey sitting in the open meadow in his harness",
  },
  {
    src: "/images/farm/dog-bailey-family.jpg",
    alt: "A family woodland walk with Bailey at Woodlands Manor Farm",
  },
  {
    src: "/images/farm/dog-bailey-grass.jpg",
    alt: "Bailey relaxing in the long grass on the farm",
  },
];

export const metadata: Metadata = {
  title: "Dog Friendly Holiday Cottages in Bude, Cornwall",
  description:
    `Seven dog-friendly cottages and two yurts in Bude, Cornwall, with a secure enclosed field for off-lead runs, dog walks from the gate and National Trust beaches nearby. ${DOG_POLICY.charge}; more than two dogs by prior agreement.`,
  alternates: { canonical: "/dog-friendly-holiday-cottages-bude/" },
  openGraph: {
    title: "Dog Friendly Holiday Cottages in Bude, Cornwall, Woodlands Manor Farm",
    description:
      `Seven cottages and two yurts welcome well-behaved dogs. ${DOG_POLICY.charge}. ${DOG_POLICY.additionalDogs} Off-lead meadow and woodland walks, with dogs under control.`,
    images: ["/images/farm/bluebell-woodland.jpg"],
  },
};

export default function DogFriendlyPage() {
  return (
    <>
      <InfoHero
        image="/images/farm/bluebell-woodland.jpg"
        alt="Bluebell woodland walk at Woodlands Manor Farm, dogs may explore off lead under control"
        eyebrow="Woodlands Manor Farm · Bude, Cornwall"
        title={
          <>
            Dog friendly holiday<br />
            <em>cottages in Bude</em>
          </>
        }
        description="Every cottage and yurt at Woodlands welcomes well-behaved dogs, with 15 acres of woodland, an open meadow and dog-friendly beaches minutes away, this is their holiday too."
      />

      <div className={styles.pageContent}>
        <p className={styles.eyebrow}>Dogs welcome, properly welcome</p>
        <h2 className={styles.sectionTitle}>
          A farm holiday your dog will <em>never forget</em>
        </h2>
        <p className={styles.sectionBody}>
          All seven of our holiday cottages and both glamping yurts welcome well-behaved dogs,
          for {DOG_POLICY.charge}. {DOG_POLICY.additionalDogs} Our own Bernedoodle, Bailey,
          will tell you there&rsquo;s plenty to explore: fifteen acres of ancient woodland,
          an open meadow and some of Cornwall&rsquo;s best dog-friendly beaches ten minutes
          down the road. {DOG_POLICY.leads}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 12,
            marginTop: 28,
          }}
        >
          {BAILEY_PHOTOS.map((p) => (
            <div
              key={p.src}
              style={{
                position: "relative",
                aspectRatio: "3 / 4",
                borderRadius: 10,
                overflow: "hidden",
              }}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 900px) 22vw, 45vw"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
            </div>
          ))}
        </div>
        <p
          style={{
            fontSize: 13,
            color: "var(--color-text-mid)",
            fontWeight: 300,
            fontStyle: "italic",
            marginTop: 10,
          }}
        >
          Bailey, our Bernedoodle, chief woodland officer.
        </p>

        <h3 className={styles.subHeading}>Places to explore</h3>
        <InfoCardGrid
          cards={[
            {
              icon: "🌳",
              title: "15-acre woodland, off lead",
              body: "Explore our ancient woodland with your dog off lead, keeping them under control. Carpeted in bluebells through April and May, there is plenty to sniff all year round.",
            },
            {
              icon: "🌾",
              title: "Open meadow, off lead",
              body: "A big open meadow for a morning or evening walk, free for dogs to run off lead. There is an open gate, so only let your dog off if you are confident in their recall.",
              variant: "violet",
            },
            {
              icon: "⚽",
              title: "Playing field, on lead",
              body: "Dogs are welcome on the playing field on a lead, as children share this space. The enclosed field is great for a calmer mooch.",
              variant: "gold",
            },
            {
              icon: "🐮",
              title: "Around the farm, on lead",
              body: "Leads on around the farmyard and courtyard please, the ponies, alpacas, goats and chickens live close by, and they're nosy.",
              variant: "dark",
            },
            {
              icon: "🏖️",
              title: "Local beaches, endless adventure",
              body: "Bude's local beaches offer endless adventure, Duckpool is a walk away, and others are a short drive.",
              variant: "gold",
            },
            {
              icon: "🐾",
              title: "Out for the day?",
              body: DOG_POLICY.supervision,
              variant: "violet",
            },
          ]}
        />

        <h3 className={styles.subHeading}>Room to run, and a hose for muddy paws</h3>
        <p style={{ fontSize: 14, color: "var(--color-text-mid)", lineHeight: 1.85, fontWeight: 300 }}>
          If your dog loves a proper run, there is space here to do it safely. We have an{" "}
          <strong>enclosed 5-acre field</strong> and an <strong>enclosed playing field</strong>{" "}
          where they can stretch their legs, and the open meadow and the woods beyond it are free
          for well-behaved dogs to roam off the lead too. Just note the meadow has an open gate,
          so only let your dog off if you are confident in their recall.
        </p>
        <p style={{ fontSize: 14, color: "var(--color-text-mid)", lineHeight: 1.85, fontWeight: 300 }}>
          Back from a muddy beach or woodland walk? There is an <strong>outdoor tap and hose in
          the courtyard</strong>, with a round dog bath, to rinse off sandy, salty paws before you
          head inside. Please bring your dog&rsquo;s favourite toys, treats and their own bed,
          though we keep a few <strong>dog blankets</strong> you are very welcome to borrow if
          something gets left behind.
        </p>

        <h3 className={styles.subHeading}>Dog-friendly beaches &amp; walks</h3>
        <p style={{ fontSize: 14, color: "var(--color-text-mid)", lineHeight: 1.85, fontWeight: 300 }}>
          <strong>
            <a href="https://www.nationaltrust.org.uk/visit/cornwall/sandymouth" target="_blank" rel="noreferrer" style={{ color: "var(--color-violet)" }}>Sandymouth</a>
          </strong>{" "}and{" "}
          <strong>
            <a href="https://www.nationaltrust.org.uk/visit/cornwall/duckpool" target="_blank" rel="noreferrer" style={{ color: "var(--color-violet)" }}>Duckpool</a>
          </strong>, our two nearest beaches, welcome dogs all year round, and both are spectacular
          National Trust coastline, with rock pools and huge sands at low tide.{" "}
          <a href="https://www.nationaltrust.org.uk/visit/cornwall/northcott-mouth" target="_blank" rel="noreferrer" style={{ color: "var(--color-violet)" }}>Northcott Mouth</a>,
          a little further along, is another dog-friendly National Trust beach. Bude&rsquo;s town
          beaches have summer restrictions, so{" "}
          <a
            href="https://www.visitbude.info/dog-friendly-beaches-in-bude/"
            target="_blank"
            rel="noreferrer"
            style={{ color: "var(--color-violet)" }}
          >
            check the latest times on Visit Bude
          </a>{" "}
          before you go. Every local pub is dog friendly too: Bailey particularly recommends the
          burgers at <Link href="/bush-inn-morwenstow-best-pub-cornwall/" style={{ color: "var(--color-violet)" }}>The Bush Inn at Morwenstow</Link>.
          For the full run-down of beaches, walks and dog-friendly pubs, read our{" "}
          <Link href="/dog-friendly-holiday-bude/" style={{ color: "var(--color-violet)" }}>complete guide to dog-friendly Bude</Link>.
        </p>

        <h3 className={styles.subHeading}>Dog walks from the farm gate</h3>
        <p style={{ fontSize: 14, color: "var(--color-text-mid)", lineHeight: 1.85, fontWeight: 300 }}>
          One of the best things about a dog-friendly stay here is how much you can walk straight
          from the door, no car needed:
        </p>
        <ul style={{ fontSize: 14, color: "var(--color-text-mid)", lineHeight: 1.85, fontWeight: 300, paddingLeft: 20, marginTop: 4 }}>
          <li style={{ marginBottom: 8 }}>
            <strong>Our own 15-acre woodland</strong> &ndash; around 30 minutes, off the lead for
            well-behaved dogs.
          </li>
          <li style={{ marginBottom: 8 }}>
            <strong>The Coombe Valley down to Duckpool</strong> &ndash; about an hour each way
            depending on your route, finishing at the wild National Trust cove.
          </li>
          <li style={{ marginBottom: 8 }}>
            <strong>The coast path to the sea</strong> &ndash; the nearest stretch is a 2-mile walk
            down to Duckpool. From there the South West Coast Path runs on to the Rectory Tea Rooms
            at Morwenstow in one direction, or south towards Bude past Sandymouth, Northcott Mouth
            and Crooklets in the other, all with cafes open in the summer season so you and the dog
            can enjoy the view.
          </li>
        </ul>
        <p style={{ fontSize: 14, color: "var(--color-text-mid)", lineHeight: 1.85, fontWeight: 300 }}>
          A short drive opens up more: <strong>Kilkhampton Common</strong> (about 5 minutes away,
          a 30-minute to 1-hour walk) and the <strong>Stowe Woods circular</strong> (around 2
          hours). Just ask Ruth and Andy when you arrive and we will point you in the right
          direction. There is more in our guide to{" "}
          <Link href="/beaches-and-walks-near-bude/" style={{ color: "var(--color-violet)" }}>beaches and walks near Bude</Link>, our{" "}
          <Link href="/walking-holidays-bude/" style={{ color: "var(--color-violet)" }}>walking holidays</Link>{" "}
          and our round-up of{" "}
          <Link href="/bude-blue-flag-beaches-2026/" style={{ color: "var(--color-violet)" }}>Bude&rsquo;s Blue Flag beaches</Link>.
        </p>

        <h3 className={styles.subHeading}>The house rules</h3>
        <p style={{ fontSize: 14, color: "var(--color-text-mid)", lineHeight: 1.85, fontWeight: 300 }}>
          A few simple things so every guest, two- and four-legged, has a great stay. Please
          bring your dog&rsquo;s own bed and bowls. {DOG_POLICY.indoors} {DOG_POLICY.leads}{" "}
          {DOG_POLICY.additionalDogs} {DOG_POLICY.supervision} Full details are on our dog rules page below, or just ask,
         we&rsquo;re dog people, we get it.
        </p>
        <div style={{ marginTop: 22 }}>
          <Link
            href="/dog-rules/"
            style={{
              display: "inline-block",
              background: "var(--color-violet)",
              color: "#FEFEFE",
              padding: "14px 28px",
              borderRadius: 2,
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Read the full dog rules →
          </Link>
        </div>
      </div>

      <Faq
        eyebrow="Good to know"
        heading="Dog-friendly cottages in Bude: your questions"
        items={[
          {
            q: "Are dogs allowed in all the cottages and yurts?",
            a: `Yes. All seven holiday cottages and both yurts at Woodlands welcome well-behaved dogs, for ${DOG_POLICY.charge}. ${DOG_POLICY.additionalDogs}`,
          },
          {
            q: "Is there somewhere my dog can run off the lead safely?",
            a: "Yes. There is an enclosed 5-acre field and an enclosed playing field for a secure run, and the open meadow and the woods beyond it are free for dogs with good recall. The meadow has an open gate, so only let your dog off if you are confident.",
          },
          {
            q: "Can I wash my dog after a muddy walk?",
            a: "Yes. There is an outdoor tap and hose in the courtyard, with a round dog bath, to rinse off sandy or muddy paws before you head inside.",
          },
          {
            q: "Are there dog walks straight from the farm?",
            a: "Yes. You can walk our own 15-acre woodland (about 30 minutes) and the Coombe Valley down to Duckpool (about an hour each way) straight from the gate, with Kilkhampton Common and Stowe Woods a short drive away.",
            link: { href: "/beaches-and-walks-near-bude/", label: "See beaches and walks near Bude" },
          },
          {
            q: "Which beaches near Bude are dog-friendly?",
            a: "Sandymouth, Duckpool and Northcott Mouth are National Trust beaches that welcome dogs all year round. Bude's town beaches have summer restrictions, so check the current times before you go.",
          },
          {
            q: "Can I leave my dog alone in the cottage?",
            a: "Please do not leave dogs unattended in a cottage or yurt. If you want to head somewhere dogs cannot go, talk to Ruth and Andy in advance and we can help arrange dog-sitting or a walk.",
          },
          {
            q: "Do you provide anything for dogs?",
            a: "We keep a few dog blankets you are welcome to borrow, but please bring your dog's own bed, bowls, toys and treats.",
          },
        ]}
      />

      <CtaStrip
        title="Bring the dog, book your stay"
        body="All nine properties are dog friendly. Best price guaranteed when you book direct."
      />
    </>
  );
}
