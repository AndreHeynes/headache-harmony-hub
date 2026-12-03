import { describe, expect, test } from "bun:test";
import { BETA_PARTICIPANT_LIMIT, COHORT_IS_CONTINUOUS, COHORT_OPENING_BADGE, COHORT_OPENING_NOTE, JOURNAL_PREMIUM_MONTHS, JOURNAL_REWARD_REQUIRES_BETA_COMPLETION } from "../src/components/landing/betaOffer";

describe("Journal Premium beta reward", () => {
  test("complimentary access lasts one month", () => {
    expect(JOURNAL_PREMIUM_MONTHS).toBe(1);
  });
  test("the reward requires completion of beta testing", () => {
    expect(JOURNAL_REWARD_REQUIRES_BETA_COMPLETION).toBe(true);
  });
});

describe("Beta cohort timing", () => {
  test("the beta is open on a continuous basis", () => {
    expect(COHORT_IS_CONTINUOUS).toBe(true);
  });
  test("the opening note states applications are continuous with no fixed start date", () => {
    expect(COHORT_OPENING_NOTE.toLowerCase()).toContain("continuous");
    expect(COHORT_OPENING_NOTE.toLowerCase()).toContain("no fixed start date");
  });
  test("the opening badge does not name a start date", () => {
    expect(COHORT_OPENING_BADGE.toLowerCase()).not.toMatch(/january|february|march|april|may|june|july|august|september|october|november|december|\d{1,2}\/\d{1,2}/);
  });
});

describe("Beta capacity", () => {
  test("the beta is capped at 70 participants", () => {
    expect(BETA_PARTICIPANT_LIMIT).toBe(70);
  });
});