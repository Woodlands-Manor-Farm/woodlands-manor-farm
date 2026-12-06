"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "@/app/page.module.css";
import { cn } from "@/lib/utils";
import { useGoogleSummary } from "@/components/home/use-google-summary";

const SLIDES = [
  {
    src: "/images/home/aerial-rose-honeysuckle-jasmine.jpg",
    alt: "Aerial view of the cottages surrounded by Cornish countryside",
    caption: "The farm from above, Coombe Valley, Cornwall",
  },
  {
    src: "/images/home/farm-courtyard-cottages.jpg",
    alt: "Woodlands Manor Farm courtyard and cottages in the sunshine, Bude Cornwall",
    caption: "The farm courtyard, Woodlands Manor Farm",
  },
  {
    src: "/images/home/playing-field-kites.jpg",
    alt: "Children flying kites in the meadow with Cornish hills beyond",
    caption: "The playing field, space for the whole family",
  },
  {
    src: "/images/home/c2909c0800e4042d.jpg",
    alt: "Heated indoor swimming pool at Woodlands Manor Farm",
    caption: "Heated indoor pool, warm 30°C all year",
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  // Only the first slide loads up front (it is the LCP image). The remaining
  // slides mount once the browser is idle, so the homepage's initial payload
  // is one hero image instead of four, a big mobile LCP/payload win.
  const [mounted, setMounted] = useState(false);
  const google = useGoogleSummary();

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const idle: (cb: () => void) => number =
      "requestIdleCallback" in window
        ? (cb) => (window as unknown as { requestIdleCallback: (cb: () => void, o?: object) => number }).requestIdleCallback(cb, { timeout: 2500 })
        : (cb) => window.setTimeout(cb, 1500);
    const id = idle(() => setMounted(true));
    return () => {
      if ("cancelIdleCallback" in window) {
        (window as unknown as { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(id);
      } else {
        clearTimeout(id);
      }
    };
  }, []);

  return (
    <section className={styles.hero}>
      {SLIDES.map((slide, i) => (
        <div key={slide.src} className={cn(styles.slide, i === active && styles.slideActive)}>
          {i === 0 || mounted ? (
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              loading={i === 0 ? undefined : "lazy"}
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center 40%" }}
            />
          ) : null}
          <div className={styles.slideOverlay} />
        </div>
      ))}

      <div className={styles.heroContent}>
        <p className={styles.heroEyebrow}>
          A 17th-century farm stay · Coombe Valley · Bude · Cornwall
        </p>
        <h1 className={styles.heroHeadline}>
          Slow down.
          <br />
          Wake up on a <em>Cornish farm.</em>
        </h1>
        <p className={styles.heroBody}>
          Seven characterful cottages, two Mongolian yurts, an indoor heated pool, and friendly farm
          animals that love attention.
        </p>
        <div className={styles.heroCtas}>
          <a href="#booking-widget" className={styles.btnPrimary}>
            Check Availability
          </a>
          <a href="#video" className={styles.btnSecondary}>
            Watch the farm tour →
          </a>
        </div>
        <div className={styles.heroRatings}>
          <span className={styles.heroRatingItem}>
            <span className={styles.heroRatingStars} aria-hidden="true">
              ★★★★★
            </span>
            <span>
              <span className={styles.heroRatingScore}>9.9</span>/10 on Booking.com · 106 reviews
            </span>
          </span>
          <span className={styles.heroRatingDivider} aria-hidden="true" />
          <span className={styles.heroRatingItem}>
            <span className={styles.heroRatingStars} aria-hidden="true">
              ★★★★★
            </span>
            <span>
              <span className={styles.heroRatingScore}>{google.rating.toFixed(1)}</span>/5 on Google · {google.count} reviews
            </span>
          </span>
        </div>
      </div>

      <div className={styles.statsBar}>
        <div className={styles.stat}>
          <div className={styles.statNum}>
            17<sup style={{ fontSize: "14px" }}>th</sup>
          </div>
          <div className={styles.statLabel}>Century Manor</div>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <div className={styles.statNum}>9</div>
          <div className={styles.statLabel}>Places to Stay</div>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <div className={styles.statNum}>5★</div>
          <div className={styles.statLabel}>Rated Farm</div>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <div className={styles.statNum}>2mi</div>
          <div className={styles.statLabel}>To the Beach</div>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <a href="#booking-widget" className={styles.bookLink}>
            Check dates →
          </a>
        </div>
      </div>

      <div className={styles.dots}>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setActive(i)}
            className={cn(styles.dot, i === active && styles.dotActive)}
          />
        ))}
      </div>
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => setActive((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
        className={cn(styles.arrow, styles.arrowPrev)}
      >
        ←
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => setActive((i) => (i + 1) % SLIDES.length)}
        className={cn(styles.arrow, styles.arrowNext)}
      >
        →
      </button>
    </section>
  );
}
