import { BOOK_HREF } from "@/lib/constants/nav";
import { PROPERTIES } from "@/lib/constants/properties";

const normalise = (path: string) => `${path.replace(/\/+$/, "")}/`;

/** Where the phone booking bar links to, or null on pages that should not show it. */
export function bookBarHref(pathname: string): string | null {
  const path = normalise(pathname);
  // The bar would cover the Christmas tree game.
  if (path === "/win-a-cornish-escape/") return null;
  if (path === "/" || path === BOOK_HREF) return "#booking-widget";
  if (PROPERTIES.some((p) => p.href === path)) return "#book";
  return BOOK_HREF;
}
