import { BOOK_HREF } from "@/lib/constants/nav";
import { PROPERTIES } from "@/lib/constants/properties";

const normalise = (path: string) => `${path.replace(/\/+$/, "")}/`;

/** Pages with an availability calendar, where nothing should interrupt a booking. */
const BOOKING_PATHS = new Set(["/", BOOK_HREF, ...PROPERTIES.map((p) => p.href)].map(normalise));

export function isBookingPage(pathname: string) {
  return BOOKING_PATHS.has(normalise(pathname));
}
