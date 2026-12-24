import assert from "node:assert/strict";
import test from "node:test";
import { bookBarHref } from "../src/lib/booking/book-bar";
import { BOOK_HREF } from "../src/lib/constants/nav";
import { PROPERTIES } from "../src/lib/constants/properties";

test("phone booking bar goes to the calendar on the page, or to the booking page", () => {
  assert.equal(bookBarHref("/"), "#booking-widget");
  assert.equal(bookBarHref(BOOK_HREF), "#booking-widget");
  for (const p of PROPERTIES) assert.equal(bookBarHref(p.href), "#book");
  assert.equal(bookBarHref("/news/"), BOOK_HREF);
  assert.equal(bookBarHref("/win-a-cornish-escape/"), null);
});
