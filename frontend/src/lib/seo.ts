import { useEffect } from "react";

// Per-page document title + description (SPA equivalent of unique meta titles/descriptions).
// Canonical URLs, OG tags and structured data ship in index.html; the WordPress guide maps
// each of these to a Rank Math page setting.
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
}
