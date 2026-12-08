import { addDays, format, isValid, parseISO } from "date-fns";

export function getProgramDate(startDate: string | null | undefined, day: number): Date | null {
  if (!startDate) return null;
  const start = parseISO(startDate);
  return isValid(start) ? addDays(start, day - 1) : null;
}

export function getProgramWeekdays(startDate: string | null | undefined): string[] {
  const start = getProgramDate(startDate, 1);
  return start ? Array.from({ length: 7 }, (_, i) => format(addDays(start, i), "EEE")) : [];
}

export function getLocalStartDate(now = new Date()): string {
  return format(now, "yyyy-MM-dd");
}