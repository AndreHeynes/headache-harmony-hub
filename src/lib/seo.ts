import config from "./seoRoutes.json";

export interface PageSeo {
  title: string;
  description: string;
  /** Absolute canonical URL; absent for pages that must stay out of search. */
  canonical?: string;
  index: boolean;
  image: string;
}

export const SITE_URL = config.siteUrl;
export const SITE_NAME = config.siteName;
export const PUBLIC_SEO_ROUTES = config.publicRoutes;
export const DISALLOWED_PATHS = config.disallow;

const normalise = (pathname: string) =>
  pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path === "/" ? "/" : path}`;

/** Search and share details for a path; anything not listed stays out of search. */
export function getPageSeo(pathname: string): PageSeo {
  const path = normalise(pathname);
  const image = absoluteUrl(config.shareImage);
  const route = PUBLIC_SEO_ROUTES.find((r) => r.path === path);
  if (!route) {
    return {
      title: config.privateTitle,
      description: PUBLIC_SEO_ROUTES[0].description,
      index: false,
      image,
    };
  }
  return {
    title: route.title,
    description: route.description,
    canonical: route.index ? absoluteUrl(route.path) : undefined,
    index: route.index,
    image,
  };
}

export const sitemapPaths = () =>
  PUBLIC_SEO_ROUTES.filter((r) => r.index).map((r) => r.path);
