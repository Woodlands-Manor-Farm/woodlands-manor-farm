import assert from "node:assert/strict";
import test from "node:test";
import { BOOK_HREF } from "../src/lib/constants/nav";
import { PROPERTIES } from "../src/lib/constants/properties";
import { isBookingPage } from "../src/lib/newsletter/popup-pages";

test("newsletter popup stays off every page with a booking calendar", () => {
  assert.equal(PROPERTIES.length, 9);
  for (const path of ["/", BOOK_HREF, ...PROPERTIES.map((p) => p.href)]) {
    assert.equal(isBookingPage(path), true, path);
    assert.equal(isBookingPage(path.replace(/\/$/, "")), true, `${path} without trailing slash`);
  }
});

test("newsletter popup is still allowed elsewhere", () => {
  for (const path of ["/news/", "/special-offers/", "/things-to-do-in-bude/", "/rose-cottage-news/"]) {
    assert.equal(isBookingPage(path), false, path);
  }
});
