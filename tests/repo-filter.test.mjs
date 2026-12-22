import test from "node:test";
import assert from "node:assert/strict";
import {
  isExcludedRepo,
  safeExcerptText,
  shouldSkipReadmeFetch,
} from "../src/lib/repo-filter.ts";

test("redacts sensitive government, contact, and credential strings", () => {
  assert.equal(safeExcerptText("Built for BC Gov internal apps"), false);
  assert.equal(safeExcerptText("Contact me at test@example.com"), false);
  assert.equal(safeExcerptText("Call 604-555-1234 for support"), false);
  assert.equal(safeExcerptText("Set API_KEY in env"), false);
  assert.equal(
    safeExcerptText(
      "Matches survey variables across data dictionaries using sentence transformers.",
    ),
    true,
  );
});

test("excludes citz-imb-ai and portfolio meta repos regardless of casing", () => {
  for (const slug of [
    "jshaam7",
    "shaam-portfolio",
    "consumption-wellbeing",
    "citz-imb-ai",
    "CITZ-IMB-AI",
  ]) {
    assert.equal(isExcludedRepo(slug), true, `Expected ${slug} to be excluded`);
  }
  assert.equal(isExcludedRepo("nlp-variable-matching"), false);
});

test("skips README fetch for forks and government-named repos", () => {
  assert.equal(shouldSkipReadmeFetch("any-fork", true), true);
  assert.equal(shouldSkipReadmeFetch("citz-imb-ai", false), true);
  assert.equal(shouldSkipReadmeFetch("bcgov-tool", false), true);
  assert.equal(shouldSkipReadmeFetch("nlp-variable-matching", false), false);
});
