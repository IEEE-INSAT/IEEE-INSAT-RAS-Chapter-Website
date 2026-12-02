import { useEffect } from "react";

export type PageMeta = {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  twitterCard?: "summary" | "summary_large_image";
};

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

/**
 * Sets the tab title and the description / social tags of the page being shown.
 * index.html carries the home page's values for the first load. Declare `meta` at module level
 * so it keeps the same identity between renders.
 */
export function usePageMeta(meta: PageMeta) {
  useEffect(() => {
    document.title = meta.title;
    setMeta("name", "description", meta.description);
    setMeta("property", "og:title", meta.ogTitle);
    setMeta("property", "og:description", meta.ogDescription);
    setMeta("property", "og:url", window.location.origin + window.location.pathname);
    setMeta("name", "twitter:card", meta.twitterCard ?? "summary_large_image");
  }, [meta]);
}
