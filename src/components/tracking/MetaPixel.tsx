import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { onConsentChange } from "@/lib/consent";
import { syncMetaPixel } from "@/lib/metaPixel";

/** Keeps the Meta Pixel in step with the current page and the visitor's cookie choice. */
const MetaPixel = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    void syncMetaPixel(pathname, search);
    return onConsentChange(() => void syncMetaPixel(pathname, search));
  }, [pathname, search]);

  return null;
};

export default MetaPixel;
