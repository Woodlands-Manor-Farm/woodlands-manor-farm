"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCookieChoiceMade } from "@/lib/analytics/use-cookie-choice";
import { bookBarHref } from "@/lib/booking/book-bar";
import { useCalendarInView } from "./use-calendar-in-view";

/**
 * Phone-only booking button fixed to the bottom of the screen. Hidden while
 * the cookie banner is open, while a calendar is on screen, and at the top of
 * the homepage, where the hero already has the same button.
 */
export function MobileBookBar() {
  const pathname = usePathname();
  const cookieChoiceMade = useCookieChoiceMade();
  const calendarInView = useCalendarInView();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = bookBarHref(pathname);
  if (!href) return null;

  const visible = cookieChoiceMade && !calendarInView && (pathname !== "/" || scrolled);

  return (
    <>
      {/* Keeps the last lines of the footer clear of the bar. */}
      <div aria-hidden="true" className="h-[76px] bg-[#4a6459] md:hidden" />
      {visible ? (
        <div className="fixed inset-x-0 bottom-0 z-[190] border-t border-[rgba(127,151,137,0.3)] bg-[var(--color-cream)] px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 md:hidden">
          <a
            href={href}
            className="flex min-h-12 items-center justify-center rounded bg-[var(--color-violet)] px-4 text-[13px] font-medium uppercase tracking-[2px] text-white no-underline"
          >
            Check dates &amp; prices
          </a>
        </div>
      ) : null}
    </>
  );
}
