import type { MetadataRoute } from "next";
import { events, nav, siteUrl } from "@/lib/site";
import { nowInChurch } from "@/lib/schedule";

export default function sitemap(): MetadataRoute.Sitemap {
  const today = nowInChurch().date;
  const live = events.filter((e) => e.href && e.endsOn >= today).map((e) => e.href!);
  const paths = ["", ...nav.flatMap((n) => [n.href, ...(n.children ?? []).map((c) => c.href)]), "/contact", "/counseling", "/privacy", ...live];
  return [...new Set(paths)].map((p) => ({
    url: `${siteUrl}${p}`,
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.7,
  }));
}
