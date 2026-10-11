import { useQuery } from "@tanstack/react-query";
import { apiGet } from "./api";
import { FALLBACK_CONTENT } from "./fallbackContent";
import type { SiteContent } from "./types";

// Site content is fetched from /api/content (editable via backend seed / future admin) with a
// full offline twin — a failed fetch degrades to identical content, never a blank section.
export function useSiteContent() {
  const q = useQuery<SiteContent>({
    queryKey: ["site-content"],
    queryFn: () => apiGet<SiteContent>("/content"),
    staleTime: 5 * 60_000,
    retry: 1,
  });

  const data = q.data && q.data.services.length > 0 ? q.data : FALLBACK_CONTENT;
  return { content: data, isOffline: q.isError, isLoading: q.isLoading };
}
