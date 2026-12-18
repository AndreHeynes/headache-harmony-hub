import { beforeEach, describe, expect, test } from "bun:test";
import { captureUtm, getUtmFields, readUtmParams } from "../src/lib/attribution";

const store = new Map<string, string>();
const session = new Map<string, string>();
const g = globalThis as any;
g.localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) };
g.sessionStorage = { getItem: (k: string) => session.get(k) ?? null, setItem: (k: string, v: string) => void session.set(k, v), removeItem: (k: string) => void session.delete(k) };
g.window = g;
let reloads = 0;
g.location = { pathname: "/about", search: "", hostname: "localhost", reload: () => void reloads++ };
const replaced: string[] = [];
g.history = { state: null, replaceState: (_s: unknown, _t: string, url: string) => void replaced.push(url) };
g.document = { createElement: () => ({}), head: { appendChild: () => {} }, cookie: "" };
// The region lookup fails here, which the consent rules treat as a consent region (EEA/UK behaviour).
g.fetch = () => Promise.reject(new Error("offline"));

const pixel = await import("../src/lib/metaPixel");
const { isPixelPage, syncMetaPixel } = pixel;
const answer = (choice: "granted" | "denied") => store.set("cookie_consent_advertising", JSON.stringify({ choice, at: Date.now() }));
const tracked = (name: string) => (g.fbq?.queue ?? []).filter((call: unknown[]) => call[0] === "track" && call[1] === name);

beforeEach(() => {
  store.clear();
  session.clear();
  reloads = 0;
  if (g.fbq) g.fbq.queue.length = 0;
});

const allTracked = () => (g.fbq?.queue ?? []).filter((call: unknown[]) => call[0] === "track" || call[0] === "trackCustom");

describe("Where the pixel may run", () => {
  test("information pages are allowed", () => {
    for (const path of ["/about", "/learn-more", "/story", "/policy"]) expect(isPixelPage(path, "")).toBe(true);
  });
  test("pages with the application or contact form are never allowed", () => {
    for (const path of ["/", "/apply", "/apply/", "/support", "/not-diagnosed"]) expect(isPixelPage(path, "")).toBe(false);
  });
  test("account and program pages are never allowed", () => {
    for (const path of ["/dashboard", "/profile", "/onboarding", "/questionnaire/hit-6", "/phase-one", "/phase-two", "/phase-three", "/phase-four", "/admin", "/sign-in", "/register"]) expect(isPixelPage(path, "")).toBe(false);
  });
  test("an address carrying a tester access token is never allowed", () => {
    expect(isPixelPage("/about", "?token=abc")).toBe(false);
  });
});

describe("Consent rule", () => {
  test("no pixel before the visitor answers, in any region", async () => {
    await syncMetaPixel("/about", "");
    g.fetch = () => Promise.resolve({ ok: true, text: () => Promise.resolve("h=localhost\nloc=US\n") });
    await syncMetaPixel("/about", "");
    expect(g.fbq).toBeUndefined();
  });
  test("a browser privacy signal overrides an earlier acceptance", async () => {
    answer("granted");
    g.navigator = { globalPrivacyControl: true };
    await syncMetaPixel("/about", "");
    g.navigator = {};
    expect(g.fbq).toBeUndefined();
  });
  test("the application page never loads the pixel, even after acceptance", async () => {
    answer("granted");
    await syncMetaPixel("/apply", "");
    await syncMetaPixel("/", "");
    expect(g.fbq).toBeUndefined();
  });
  test("after acceptance an information page sends one page view and nothing else", async () => {
    answer("granted");
    g.location.pathname = "/about";
    g.location.search = "?utm_source=facebook&fbclid=abc";
    await syncMetaPixel("/about", g.location.search);
    g.location.search = "";
    await syncMetaPixel("/about", "");
    expect(replaced).toEqual(["/about"]);
    expect(tracked("PageView")).toHaveLength(1);
    expect(allTracked()).toHaveLength(1);
  });
  test("moving on to the application or a program page reloads it without Meta", async () => {
    await syncMetaPixel("/apply", "");
    expect(reloads).toBe(1);
    await syncMetaPixel("/phase-one", "");
    expect(reloads).toBe(2);
    expect(allTracked()).toHaveLength(0);
  });
  test("withdrawing consent on an information page stops sending", async () => {
    answer("granted");
    await syncMetaPixel("/story", "");
    g.fbq.queue.length = 0;
    answer("denied");
    await syncMetaPixel("/story", "");
    await syncMetaPixel("/learn-more", "");
    expect(allTracked()).toHaveLength(0);
    expect(g.fbq.queue.some((call: unknown[]) => call[0] === "consent" && call[1] === "revoke")).toBe(true);
  });
});

describe("Conversion events", () => {
  test("the site has no way to send an application or any other conversion to Meta", () => {
    expect(Object.keys(pixel).sort()).toEqual(["META_PIXEL_ID", "cookieBarMessage", "isPixelPage", "syncMetaPixel"]);
  });
});

describe("UTM parameters", () => {
  test("incoming UTMs are read for the signup record", () => {
    expect(readUtmParams("?utm_source=facebook&utm_medium=paid&utm_campaign=beta&fbclid=x")).toEqual({ utm_source: "facebook", utm_medium: "paid", utm_campaign: "beta" });
  });
  test("a link without UTMs stores nothing", () => {
    expect(readUtmParams("?token=abc")).toEqual({});
  });
  test("campaign values survive the overview to application navigation", () => {
    g.location.search = "?utm_source=landing&utm_medium=overview&utm_campaign=beta&utm_term=program&utm_content=main_cta";
    captureUtm();
    g.location.search = "";
    expect(getUtmFields()).toEqual({
      utm_source: "landing",
      utm_medium: "overview",
      utm_campaign: "beta",
      utm_term: "program",
      utm_content: "main_cta",
    });
  });
  test("a directly tagged application supplies its values without stored attribution", () => {
    g.location.search = "?utm_source=landing&utm_medium=cta&utm_campaign=beta";
    expect(getUtmFields()).toEqual({ utm_source: "landing", utm_medium: "cta", utm_campaign: "beta" });
  });
  test("an unrelated later address does not replace the original campaign", () => {
    g.location.search = "?utm_source=landing&utm_campaign=beta";
    captureUtm();
    g.location.search = "?token=not-a-campaign";
    expect(getUtmFields()).toEqual({ utm_source: "landing", utm_campaign: "beta" });
  });
});

describe("Cookie bar wording", () => {
  test("pages without Meta never say advertising is measured there", () => {
    for (const path of ["/", "/apply", "/support", "/sign-in", "/dashboard", "/phase-one"]) {
      const text = pixel.cookieBarMessage(isPixelPage(path, ""));
      expect(text).toContain("No advertising cookies or Meta tracking are used on this page");
      expect(text).not.toContain("on this page, which show us");
    }
  });

  test("information pages name Meta advertising cookies before acceptance", () => {
    for (const path of ["/about", "/learn-more", "/story", "/policy"]) {
      expect(pixel.cookieBarMessage(isPixelPage(path, ""))).toContain("Meta advertising cookies on this page");
    }
  });
});
