import { describe, expect, test } from "bun:test";
import { JOURNAL_PREMIUM_MONTHS, JOURNAL_REWARD_REQUIRES_BETA_COMPLETION } from "../src/components/landing/betaOffer";

describe("Journal Premium beta reward", () => {
  test("complimentary access lasts one month", () => {
    expect(JOURNAL_PREMIUM_MONTHS).toBe(1);
  });
  test("the reward requires completion of beta testing", () => {
    expect(JOURNAL_REWARD_REQUIRES_BETA_COMPLETION).toBe(true);
  });
});