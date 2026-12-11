import { beforeEach, describe, expect, test } from "bun:test";
import { readUtmParams } from "../src/lib/attribution";

const store = new Map<string, string>();
const g = globalThis as any;
g.localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) };
g.window = g;
g.location = { pathname: "/apply", search: "", hostname: "localhost" };
g.document = { createElement: () => ({}), head: { appendChild: () => {} } };
// The region lookup fails here, which the consent rules treat as a consent region (EEA/UK behaviour).
g.fetch = () => Promise.reject(new Error("offline"));

const { APPLICATION_EVENT_ENABLED, isPixelPage, syncMetaPixel, trackConversion } = await import("../src/lib/metaPixel");
const answer = (choice: "granted" | "denied") => store.set("cookie_consent_advertising", JSON.stringify({ choice, at: Date.now() }));
const tracked = (name: string) => (g.fbq?.queue ?? []).filter((call: unknown[]) => call[0] === "track" && call[1] === name);

beforeEach(() => {
  store.clear();
  g.location.pathname = "/apply";
  g.location.search = "";
  if (g.fbq) g.fbq.queue.length = 0;
});

describe("Where the pixel may run", () => {
  test("public marketing pages are allowed", () => {
    for (const path of ["/", "/apply", "/about", "/learn-more", "/story", "/support", "/policy"]) expect(isPixelPage(path, "")).toBe(true);
  });
  test("account and program pages are never allowed", () => {
    for (const path of ["/dashboard", "/profile", "/onboarding", "/questionnaire/hit-6", "/phase-one", "/phase-two", "/phase-three", "/phase-four", "/admin", "/sign-in", "/register", "/not-diagnosed"]) expect(isPixelPage(path, "")).toBe(false);
  });
  test("an address carrying a tester access token is never allowed", () => {
    expect(isPixelPage("/", "?token=abc")).toBe(false);
  });
});

describe("Consent rule", () => {
  test("no pixel in a consent region before the visitor answers", async () => {
    await syncMetaPixel("/", "");
    expect(g.fbq).toBeUndefined();
  });
  test("a refusal sends nothing", async () => {
    answer("denied");
    expect(await trackConversion("SubmitApplication", { content_name: "program" }, "refused")).toBe(false);
    expect(tracked("SubmitApplication")).toHaveLength(0);
  });
  test("after acceptance a public page sends one page view, a program page none", async () => {
    answer("granted");
    await syncMetaPixel("/", "");
    await syncMetaPixel("/", "");
    await syncMetaPixel("/phase-one", "");
    expect(tracked("PageView")).toHaveLength(1);
  });
});

describe("Conversion events", () => {
  test("an event fires once per success", async () => {
    answer("granted");
    expect(await trackConversion("SubmitApplication", { content_name: "program" }, "once")).toBe(true);
    expect(await trackConversion("SubmitApplication", { content_name: "program" }, "once")).toBe(false);
    const calls = tracked("SubmitApplication");
    expect(calls).toHaveLength(1);
    expect(calls[0][2]).toEqual({ content_name: "program" });
  });
  test("the application event is held by the owner's decision", () => {
    expect(APPLICATION_EVENT_ENABLED).toBe(false);
  });
});

describe("UTM parameters", () => {
  test("incoming UTMs are read for the signup record", () => {
    expect(readUtmParams("?utm_source=facebook&utm_medium=paid&utm_campaign=beta&fbclid=x")).toEqual({ utm_source: "facebook", utm_medium: "paid", utm_campaign: "beta" });
  });
  test("a link without UTMs stores nothing", () => {
    expect(readUtmParams("?token=abc")).toEqual({});
  });
});
