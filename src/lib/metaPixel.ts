import { hasAccepted } from "./consent";

export const META_PIXEL_ID = "1602278094825338";

/**
 * Information pages only. Any page with the application form (home, /apply),
 * the support contact form, or account and program content is left out: what
 * visitors do there can reveal a health condition, so Meta must not load there.
 * No conversion events are sent to Meta from anywhere on this site, and the
 * pixel loads only after the visitor has explicitly accepted advertising.
 */
const PIXEL_PATHS = ["/about", "/learn-more", "/story", "/policy"];

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

/** Information page, and no tester access token in the address. */
export function isPixelPage(pathname: string, search: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  return PIXEL_PATHS.includes(path) && !new URLSearchParams(search).has("token");
}

/**
 * Cookie bar wording for the current page. It must never say advertising
 * measurement happens on a page where Meta is not allowed to load.
 */
export function cookieBarMessage(onPixelPage: boolean): string {
  const base = "We count visits without identifying you. If you accept, we also measure clicks on this site so we can improve it.";
  return onPixelPage
    ? `${base} Accepting also allows Meta advertising cookies on this page, which show us which of our adverts bring visitors. They are used only on our About, How it works, Our story and Policy pages.`
    : `${base} No advertising cookies or Meta tracking are used on this page. Accepting also allows Meta advertising cookies on four information pages only (About, How it works, Our story and Policy). Use Cookie settings to choose each one separately.`;
}

let sending = false;
let lastPage: string | null = null;
let latestSync = 0;

function install(): Fbq {
  if (window.fbq) return window.fbq;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  // Page views are sent by hand, so program pages never report themselves.
  fbq.disablePushState = true;
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  // No automatic button-click or page-content events.
  fbq("set", "autoConfig", false, META_PIXEL_ID);
  fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
  sending = true;
  return fbq;
}

/** Meta reads the full address, so campaign labels, click IDs and fragments are removed before it loads. */
function stripAddress(): void {
  const { pathname, search, hash } = window.location;
  if ((search || hash) && typeof window.history?.replaceState === "function") {
    window.history.replaceState(window.history.state, "", pathname);
  }
}

function clearMetaCookies(): void {
  const parts = window.location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => parts.slice(i).join(".")).filter((d) => d.includes("."))];
  for (const name of ["_fbp", "_fbc"]) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=.${domain}` : ""}`;
    }
  }
}

/** Call on every page change and consent change: sends a page view where permitted, and removes Meta everywhere else. */
export async function syncMetaPixel(pathname: string, search: string): Promise<void> {
  const sync = ++latestSync;
  const onPixelPage = isPixelPage(pathname, search);
  if (!onPixelPage && window.fbq) {
    // The Meta library stays in memory once loaded, so an excluded page is
    // reloaded to guarantee it is not present there at all.
    window.fbq("consent", "revoke");
    sending = false;
    window.location.reload();
    return;
  }
  const ok = onPixelPage && hasAccepted("advertising");
  if (sync !== latestSync) return;
  if (!ok) {
    lastPage = null;
    if (window.fbq && sending) {
      window.fbq("consent", "revoke");
      sending = false;
      clearMetaCookies();
    }
    return;
  }
  stripAddress();
  const fbq = install();
  if (!sending) {
    fbq("consent", "grant");
    sending = true;
  }
  if (lastPage !== pathname) {
    lastPage = pathname;
    fbq("track", "PageView");
  }
}
