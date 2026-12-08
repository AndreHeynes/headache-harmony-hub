import { describe, expect, test } from "bun:test";
import { format } from "date-fns";
import { shouldValidateBetaAccess } from "../src/lib/betaAccessRouting";
import { getLocalStartDate, getProgramDate, getProgramWeekdays } from "../src/lib/programDates";

describe("Tester access routing", () => {
  test("a homepage access link requires validation", () => {
    expect(shouldValidateBetaAccess(true, "?token=test-access-link")).toBe(true);
  });
  test("ordinary public visits remain ungated", () => {
    expect(shouldValidateBetaAccess(true, "")).toBe(false);
  });
  test("protected pages always require validation", () => {
    expect(shouldValidateBetaAccess(false, "")).toBe(true);
  });
});

describe("Phase 2 calendar dates", () => {
  test("a Thursday start aligns headers and the selected date", () => {
    expect(getProgramWeekdays("2026-04-09")).toEqual(["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"]);
    const day = getProgramDate("2026-04-09", 1);
    expect(day && format(day, "EEEE d MMM")).toBe("Thursday 9 Apr");
  });
  test("weeks continue from the same start weekday", () => {
    const day = getProgramDate("2026-04-09", 8);
    expect(day && format(day, "EEEE yyyy-MM-dd")).toBe("Thursday 2026-04-16");
  });
  test("all seven possible start weekdays match the first calendar header", () => {
    for (let date = 6; date <= 12; date++) {
      const start = `2026-04-${String(date).padStart(2, "0")}`;
      const day = getProgramDate(start, 1);
      expect(getProgramWeekdays(start)[0]).toBe(day && format(day, "EEE"));
    }
  });
  test("missing or invalid start dates do not invent weekdays", () => {
    expect(getProgramDate(null, 1)).toBeNull();
    expect(getProgramWeekdays("invalid")).toEqual([]);
  });
  test("start date uses the local calendar day around midnight", () => {
    const previousTZ = process.env.TZ;
    try {
      process.env.TZ = "Pacific/Auckland";
      expect(getLocalStartDate(new Date("2026-04-08T12:30:00Z"))).toBe("2026-04-09");
      process.env.TZ = "America/Los_Angeles";
      expect(getLocalStartDate(new Date("2026-04-09T01:30:00Z"))).toBe("2026-04-08");
    } finally {
      if (previousTZ === undefined) delete process.env.TZ;
      else process.env.TZ = previousTZ;
    }
  });
});