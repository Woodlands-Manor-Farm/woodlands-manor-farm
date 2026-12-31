import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaStrip, InfoCardGrid, InfoHero, infoStyles as styles } from "@/components/info/info-shell";
import { Faq } from "@/components/seo/faq";
import { DOG_POLICY } from "@/lib/constants/dog-policy";
import { TOTAL_GUEST_CAPACITY } from "@/lib/constants/properties";
import { SITE } from "@/lib/constants/seo";

/** Guests who can each have their own bed: 30 in the cottages and 6 in the yurts. */
const OWN_BED_CAPACITY = 36;
const WALKS_HREF = "/beaches-and-walks-near-bude/#walks";
const GROUP_ENQUIRY = `mailto:${SITE.contact.email}?subject=${encodeURIComponent("Walking group enquiry")}`;

type Walk = {
  name: string;
  meta: string;
  body: string;
  link: { href: string; label: string };
  secondLink?: { href: string; label: string };
};

const WALK_GROUPS: { heading: string; walks: Walk[] }[] = [
  {
    heading: "From the farm gate",
    walks: [
      {
        name: "Our woodland walk",
        meta: "About 30 minutes · One steep stretch",
        body: "Through our own 15 acres of woodland and back over the fields, finishing behind the swimming pool. In April and May the path is lined with bluebells.",
        link: { href: WALKS_HREF, label: "Directions from the farm" },
      },
      {
        name: "Woodland path to Kilkhampton",
        meta: "About 50 minutes each way · Woodland paths, one stile",
        body: "Follow our woodland track past the ford, then cross the stream and carry on through the trees to the village of Kilkhampton. Come back the same way.",
        link: { href: WALKS_HREF, label: "Directions from the farm" },
      },
      {
        name: "Coombe Valley to Duckpool",
        meta: "About an hour each way · Hilly, can be muddy",
        body: "Follow the valley down through the hamlet of Coombe to our nearest beach, a wild little cove where you can join the South West Coast Path.",
        link: { href: WALKS_HREF, label: "Directions from the farm" },
      },
      {
        name: "Lee Wood circular",
        meta: "About 4 miles · Around 2 hours · Woodland and quiet lanes",
        body: "Follow the lane down past Lee Barton to the bottom of the valley, then walk beside the stream through Lee Wood. Quiet country lanes bring you back past Forda Farm.",
        link: { href: WALKS_HREF, label: "Directions from the farm" },
      },
      {
        name: "Stowe Woods circular",
        meta: "About 5 miles · 2½ to 3 hours · Hilly, muddy after rain",
        body: "Walk down the valley to Coombe, with its ford, old mill and thatched cottages, then climb past Stowe Barton and loop back through Stowe Woods. Phone signal is patchy in the valley, so save your map before you go.",
        link: { href: WALKS_HREF, label: "Directions to Coombe" },
        secondLink: {
          href: "https://www.visitbude.info/walks-guides/duckpool-and-coombe-valley/",
          label: "Visit Bude guide to the woods",
        },
      },
      {
        name: "Duckpool to Crooklets Beach, Bude",
        meta: "About 11 miles there and back · A full day · Steep in places",
        body: "Walk down to Duckpool, then follow the coast path south past Sandymouth and Northcott Mouth to Crooklets Beach. For a shorter day, walk one way (about 5½ miles) and take a taxi home. Stay on the cliff path, as the tide can cut you off on the beaches. Crooklets has a seasonal dog ban.",
        link: { href: WALKS_HREF, label: "Directions to Duckpool" },
        secondLink: {
          href: "https://www.nationaltrust.org.uk/visit/cornwall/sandymouth/sandymouth-to-duckpool-coastal-walk",
          label: "National Trust guide to the first stretch",
        },
      },
    ],
  },
  {
    heading: "A short drive away",
    walks: [
      {
        name: "Morwenstow to Marsland Mouth",
        meta: "About 5 miles · 3 hours · Strenuous",
        body: "One of the great local walks. High cliffs lead to a remote cove on the Devon border, then quiet farmland brings you back to Morwenstow church. There are steep climbs, stiles and unfenced cliff edges, and dogs will need lifting over at least two of the stiles.",
        link: {
          href: "https://www.visitbude.info/walks-guides/morwenstow-and-marsland-mouth-circular-walk/",
          label: "Visit Bude route guide",
        },
      },
      {
        name: "Morwenstow and Hawker’s Hut",
        meta: "3 miles · 1½ hours · Moderate",
        body: "A shorter circular walk to the clifftop hut built by Morwenstow’s eccentric Victorian vicar, Robert Hawker. Expect steep slopes, stiles and unfenced cliffs.",
        link: {
          href: "https://www.nationaltrust.org.uk/visit/cornwall/sandymouth/morwenstow-circular-walk",
          label: "National Trust route guide",
        },
      },
      {
        name: "Duckpool and Steeples",
        meta: "1 mile · 30 to 40 minutes · Very steep in places",
        body: "Short but breathtaking, with a sharp climb from the beach car park to big views along the coast. Not one for anyone who dislikes heights.",
        link: {
          href: "https://www.nationaltrust.org.uk/visit/cornwall/duckpool/duckpool-and-steeples-walk",
          label: "National Trust route guide",
        },
      },
      {
        name: "Bude coast and canal",
        meta: "5.7 miles · Moderate · No stiles",
        body: "A gentle climb out of Bude along the cliffs, then back beside the canal. A good choice for mixed abilities, with cafés and pubs in town at the end.",
        link: {
          href: "https://www.southwestcoastpath.org.uk/walksdb/34/",
          label: "South West Coast Path route guide",
        },
      },
    ],
  },
  {
    heading: "For serious walkers",
    walks: [
      {
        name: "Bude to Crackington Haven",
        meta: "9.8 miles one way · A tough day out",
        body: "A full day on the South West Coast Path, heading south from Bude to a cove framed by some of the highest cliffs in Cornwall.",
        link: {
          href: "https://www.southwestcoastpath.org.uk/walksdb/146/",
          label: "South West Coast Path route guide",
        },
      },
      {
        name: "Hartland Quay to Bude",
        meta: "15.2 miles one way · Severe",
        body: "Known as one of the toughest days on the whole coast path, with one steep valley after another. Spectacular, and only for fit and experienced walkers.",
        link: {
          href: "https://www.southwestcoastpath.org.uk/walksdb/145/",
          label: "South West Coast Path route guide",
        },
      },
    ],
  },
];

export const metadata: Metadata = {
  title: "Walking Holidays in Bude, Cornwall",
  description:
    "Walking holidays in Bude, Cornwall, in a peaceful farm valley two miles from the South West Coast Path. Cottages, yurts and a heated indoor pool. Groups welcome.",
  alternates: { canonical: "/walking-holidays-bude/" },
};

function WalkLink({ link }: { link: Walk["link"] }) {
  const props = { className: styles.inlineLink, style: { fontSize: 14 } };
  return link.href.startsWith("http") ? (
    <a href={link.href} target="_blank" rel="noreferrer" {...props}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} {...props}>
      {link.label}
    </Link>
  );
}

function WalkCard({ walk }: { walk: Walk }) {
  return (
    <article
      style={{
        background: "#fff",
        border: "1px solid rgba(127,151,137,0.15)",
        borderRadius: 4,
        padding: "24px 26px",
      }}
    >
      <h4 style={{ fontFamily: "var(--font-serif)", fontSize: 21, fontWeight: 400, color: "#4a6459", marginBottom: 4 }}>
        {walk.name}
      </h4>
      <p style={{ fontSize: 13, color: "var(--color-violet)", marginBottom: 10, fontWeight: 500 }}>{walk.meta}</p>
      <p className={styles.sectionBody} style={{ marginBottom: 12 }}>
        {walk.body}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
        <WalkLink link={walk.link} />
        {walk.secondLink ? <WalkLink link={walk.secondLink} /> : null}
      </div>
    </article>
  );
}

export default function Page() {
  return (
    <>
      <InfoHero
        image="/images/farm/bluebell-woodland.jpg"
        strongOverlay
        alt="A woodland path lined with bluebells at Woodlands Manor Farm"
        eyebrow="Woodlands Manor Farm · Bude, Cornwall"
        title={
          <>
            Walking holidays
            <br />
            <em>in Bude, Cornwall</em>
          </>
        }
        description="Woodland, valley and coast path walks, with a peaceful farm and a heated indoor pool to come home to."
      />

      <div className={styles.pageContent}>
        <h2 className={styles.sectionTitle}>
          Leave the car <em>behind</em>
        </h2>
        <p className={styles.sectionBody}>
          Lace up your boots and go. Our own woodland starts at the farm gate, and the Coombe Valley leads
          you down to the sea at Duckpool. From there, the South West Coast Path runs north to Morwenstow
          and south to Bude, along some of the most dramatic cliffs in England.
        </p>

        <div className={styles.imageBand}>
          {[
            { src: "/images/farm/meadow-woodlands-sign.jpg", alt: "The Woodland Walk sign and gate at Woodlands Manor Farm" },
            { src: "/images/bude/beach-duckpool-thrift.jpg", alt: "North Cornwall beach with sea thrift in bloom near Bude" },
            { src: "/images/farm/dog-bailey-bluebells.jpg", alt: "Bailey the dog on the bluebell woodland walk" },
          ].map((p) => (
            <div key={p.src} className={styles.imageBandItem}>
              <Image src={p.src} alt={p.alt} fill sizes="(max-width: 640px) 50vw, 33vw" />
            </div>
          ))}
        </div>

        <h2 className={styles.sectionTitle} style={{ marginTop: 64 }}>
          Our favourite <em>walks</em>
        </h2>
        <p className={styles.sectionBody}>
          From a stroll before breakfast to a full day on the cliffs. For the six that start right at our
          gate, with step-by-step directions, read our guide to{" "}
          <Link href="/walks-from-woodlands-manor-farm-bude/" className={styles.inlineLink}>
            six walks from the farm gate
          </Link>
          . Follow the links for the full route, and check the weather and tide times before you set off.
        </p>
        {WALK_GROUPS.map((group) => (
          <section key={group.heading}>
            <h3 className={styles.subHeading}>{group.heading}</h3>
            <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))" }}>
              {group.walks.map((walk) => (
                <WalkCard key={walk.name} walk={walk} />
              ))}
            </div>
          </section>
        ))}
        <p className={styles.sectionBody} style={{ marginTop: 20 }}>
          The two walks for serious walkers are one way, so you will need to arrange a lift or taxi for one end.
        </p>
      </div>

      <div className={styles.band}>
        <div className={styles.bandInner} style={{ maxWidth: 1100 }}>
          <h2 className={styles.sectionTitle}>
            Come home to <em>this</em>
          </h2>
          <InfoCardGrid
            cards={[
              { icon: "🏊", title: "Heated indoor pool", body: "Kept at 30°C and open 8am to 8pm every day, so you can ease tired legs whatever the weather." },
              { icon: "🔥", title: "Somewhere warm to stay", body: "Seven stone cottages and two yurts. Many have a wood burner, and The Stables has a freestanding jacuzzi bath." },
              { icon: "🧺", title: "Muddy clothes sorted", body: "There is a laundry on site with a washing machine and dryer. Bed linen and towels are included." },
            ]}
          />
        </div>
      </div>

      <section className={styles.split} id="groups">
        <div className={styles.splitImg}>
          <Image
            src="/images/the-manor-house/manor-twin-middle.jpg"
            alt="Twin bedroom with iron bedsteads in the Manor House"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className={styles.splitContent}>
          <h2 className={styles.sectionTitle}>
            Walking <em>groups</em>
          </h2>
          <p>
            Bring your walking club or a group of friends. We can give up to {OWN_BED_CAPACITY} people a bed
            each, mostly in shared twin rooms, or sleep up to {TOTAL_GUEST_CAPACITY} if couples share.
          </p>
          <ul className={styles.itemList} style={{ marginTop: 0, marginBottom: 20 }}>
            <li>Up to 10: the Manor House</li>
            <li>Up to 16: the Manor House and Rose Cottage</li>
            <li>Up to 30: all seven cottages</li>
            <li>Up to {OWN_BED_CAPACITY}: the whole farm, with both yurts</li>
          </ul>
          <p>
            Book three or more properties and we will give you a group discount, tailored to your dates.
          </p>
          <p>
            <a
              href={GROUP_ENQUIRY}
              className={styles.btnWhite}
              style={{ display: "inline-block", background: "var(--color-deep-green)", color: "var(--color-cream)" }}
            >
              Ask about a group stay
            </a>
          </p>
          <p>
            Or call Andy on{" "}
            <a href={`tel:${SITE.contact.phone}`} className={styles.inlineLink}>
              07887 677 354
            </a>
          </p>
        </div>
      </section>

      <div className={styles.pageContent} style={{ paddingBottom: 24 }}>
        <h2 className={styles.sectionTitle}>
          When to <em>come</em>
        </h2>
        <ul className={styles.itemList}>
          <li>February and March: big waves and dramatic skies</li>
          <li>April and May: bluebells in our woods and wildflowers in the lanes</li>
          <li>June: long, light evenings before the school holidays</li>
          <li>September and October: golden days and quieter paths</li>
        </ul>
      </div>

      <Faq
        eyebrow="Good to know"
        heading="Walking holidays: your questions answered"
        items={[
          {
            q: "Can we walk to the coast path from the farm?",
            a: "Yes. Follow the Coombe Valley down to Duckpool, where you can join the South West Coast Path. It takes about an hour each way, and the walk back is uphill.",
            link: { href: WALKS_HREF, label: "See directions for walks from the farm" },
          },
          {
            q: "Can we bring our dogs?",
            a: `Yes, well-behaved dogs are welcome. ${DOG_POLICY.charge}. ${DOG_POLICY.additionalDogs} Please keep dogs on a lead near livestock and cliff edges.`,
            link: { href: "/dog-rules/", label: "Read our dog rules" },
          },
          {
            q: "Do walking groups have to share beds?",
            a: `No. We can give up to ${OWN_BED_CAPACITY} people a bed each across the cottages and yurts. Send us your room list when you book and we will help you plan who goes where.`,
          },
          {
            q: "Is there somewhere to eat nearby?",
            a: "Every cottage and yurt has its own kitchen, and there is a shop and pub within two miles. Bude has plenty more cafés, pubs and restaurants.",
            link: { href: "/places-to-eat-in-bude/", label: "See places to eat in Bude" },
          },
        ]}
      />

      <CtaStrip title="Ready to get your boots on?" body="Book direct for our best price, with no booking fees." />
    </>
  );
}
