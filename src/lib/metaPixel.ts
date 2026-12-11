import { canTrack } from "./consent";

export const META_PIXEL_ID = "1602278094825338";

/**
 * Sending the application event is on hold: applying requires a diagnosed
 * headache, so the event would tell Meta about a health condition. Turn it on
 * only once the site owner has confirmed their Meta dataset allows it.
 */
export const APPLICATION_EVENT_ENABLED = false;

/** The pixel runs on public marketing pages only, never on account or program pages. */
const PIXEL_PATHS = ["/", "/apply", "/about", "/learn-more", "/story", "/support", "/policy"];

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

/** Public marketing page, and no tester access token in the address. */
export function isPixelPage(pathname: string, search: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  return PIXEL_PATHS.includes(path) && !new URLSearchParams(search).has("token");
}

let sending = false;
let lastPage: string | null = null;
let latestSync = 0;
const sentEvents = new Set<string>();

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

async function allowed(pathname: string, search: string): Promise<boolean> {
  return isPixelPage(pathname, search) && (await canTrack("advertising"));
}

/** Call on every page change and consent change: sends a page view where permitted, stops sending elsewhere. */
export async function syncMetaPixel(pathname: string, search: string): Promise<void> {
  const sync = ++latestSync;
  const ok = await allowed(pathname, search);
  if (sync !== latestSync) return;
  if (!ok) {
    lastPage = null;
    if (window.fbq && sending) {
      window.fbq("consent", "revoke");
      sending = false;
    }
    return;
  }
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

/** Sends one conversion per event ID, and only where the pixel is permitted. */
export async function trackConversion(
  name: string,
  params: Record<string, string>,
  eventId: string,
): Promise<boolean> {
  if (sentEvents.has(eventId)) return false;
  sentEvents.add(eventId);
  if (!(await allowed(window.location.pathname, window.location.search))) return false;
  const fbq = install();
  if (!sending) {
    fbq("consent", "grant");
    sending = true;
  }
  fbq("track", name, params, { eventID: eventId });
  return true;
}

/** Called once after an application has been saved successfully. */
export function trackProgramApplication(eventId: string): void {
  if (!APPLICATION_EVENT_ENABLED) return;
  void trackConversion("SubmitApplication", { content_name: "program" }, eventId);
}
