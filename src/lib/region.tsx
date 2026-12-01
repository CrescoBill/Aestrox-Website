import type { ReactNode } from "react";
import type { PriceRegion } from "@/data/site";

/**
 * Regional pricing without a flash or a hydration mismatch.
 *
 * Pages are prerendered once, so both versions of a regional value are in the
 * HTML and CSS shows one. This inline script runs in <head> before the first
 * paint and marks <html data-region="india|international"> from the browser's
 * time zone (India has a single zone), falling back to its language. Without
 * JavaScript, and for crawlers that do not run it, the page shows India.
 * `?region=international` or `?region=india` overrides it for previews.
 * The build hashes this script into the Content-Security-Policy.
 */
export const regionScript = `(function(){try{var d=document.documentElement,q=new URLSearchParams(location.search).get("region");if(q==="india"||q==="international"){d.setAttribute("data-region",q);return}var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}var india=tz==="Asia/Kolkata"||tz==="Asia/Calcutta";if(!tz){var l=(navigator.languages&&navigator.languages[0])||navigator.language||"";india=/-IN$/i.test(l)}d.setAttribute("data-region",india?"india":"international")}catch(e){}})();`;

/** The visitor's pricing region, read after the head script has run. */
export function currentRegion(): PriceRegion {
  if (typeof document === "undefined") return "india";
  return document.documentElement.dataset["region"] === "international" ? "international" : "india";
}

/** Renders the India and international versions; CSS shows the visitor's one. */
export function Regional({
  india,
  international,
  block = false,
}: {
  india: ReactNode;
  international: ReactNode;
  /** Use block wrappers when the content holds paragraphs or other blocks. */
  block?: boolean;
}) {
  const Tag = block ? "div" : "span";
  return (
    <>
      <Tag className="region-india">{india}</Tag>
      <Tag className="region-international">{international}</Tag>
    </>
  );
}
