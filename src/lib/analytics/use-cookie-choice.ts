"use client";

import { useEffect, useState } from "react";
import { CONSENT_CHANGED, CONSENT_KEY, readAnalyticsChoice } from "./consent";

/** True once the visitor has answered the cookie banner. */
export function useCookieChoiceMade() {
  const [made, setMade] = useState(false);

  useEffect(() => {
    const check = () => {
      try {
        if (readAnalyticsChoice(localStorage.getItem(CONSENT_KEY))) setMade(true);
      } catch {
        // localStorage unavailable, wait for the in-tab event instead.
      }
    };
    const onChoice = () => setMade(true);
    check();
    window.addEventListener(CONSENT_CHANGED, onChoice);
    window.addEventListener("storage", check);
    return () => {
      window.removeEventListener(CONSENT_CHANGED, onChoice);
      window.removeEventListener("storage", check);
    };
  }, []);

  return made;
}
