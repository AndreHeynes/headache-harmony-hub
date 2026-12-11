import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { getPageSeo, SITE_NAME } from "@/lib/seo";

/** Sets the title, description and share tags for whichever page is open. */
export const RouteSeo = () => {
  const { pathname } = useLocation();
  const seo = getPageSeo(pathname);

  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="robots" content={seo.index ? "index, follow" : "noindex, nofollow"} />
      {seo.canonical && <link rel="canonical" href={seo.canonical} />}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      {seo.canonical && <meta property="og:url" content={seo.canonical} />}
      <meta property="og:image" content={seo.image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
    </Helmet>
  );
};

export default RouteSeo;
