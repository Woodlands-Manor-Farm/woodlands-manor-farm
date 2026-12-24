"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Ids of the sections that hold an availability calendar. */
const CALENDAR_SECTIONS = "#book, #booking-widget";

/** True while the page's availability calendar is on screen. */
export function useCalendarInView() {
  const pathname = usePathname();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const section = document.querySelector(CALENDAR_SECTIONS);
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(section);
    return () => {
      observer.disconnect();
      setInView(false);
    };
  }, [pathname]);

  return inView;
}
