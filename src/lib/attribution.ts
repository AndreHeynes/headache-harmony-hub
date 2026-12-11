/**
 * Campaign labels (UTM parameters) from the link a visitor arrived through,
 * kept for the browser session so an application made later can record them.
 */
export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmFields = Partial<Record<UtmKey, string>>;

const STORAGE_KEY = "program_utm";
const MAX_LENGTH = 200;

/** Reads the UTM parameters present in a query string; absent or empty ones are left out. */
export function readUtmParams(search: string): UtmFields {
  const params = new URLSearchParams(search);
  const fields: UtmFields = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim().slice(0, MAX_LENGTH);
    if (value) fields[key] = value;
  }
  return fields;
}

/** Remembers the UTMs of the current address, if it carries any. */
export function captureUtm(): void {
  try {
    const fields = readUtmParams(window.location.search);
    if (Object.keys(fields).length > 0) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fields));
  } catch {
    // Storage can be unavailable (private mode); attribution is optional.
  }
}

/** UTMs to save with a signup: the current address wins, then the ones the visit started with. */
export function getUtmFields(): UtmFields {
  try {
    const current = readUtmParams(window.location.search);
    if (Object.keys(current).length > 0) return current;
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
    const fields: UtmFields = {};
    for (const key of UTM_KEYS) {
      if (typeof stored?.[key] === "string" && stored[key]) fields[key] = stored[key].slice(0, MAX_LENGTH);
    }
    return fields;
  } catch {
    return {};
  }
}
