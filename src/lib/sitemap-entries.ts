import type { MetadataRoute } from "next";
import { PRIMARY_NAV } from "@/lib/site-pages";
import { absoluteUrl } from "@/lib/site-url";

/**
 * Sitemap rows for Google Search Console — absolute URLs on canonical host,
 * unique paths only. No lastmod: these pages have no stored content date,
 * and a build-time date would mark every page changed on each deploy.
 */
export function getSitemapEntries(): MetadataRoute.Sitemap {
	return PRIMARY_NAV.map((route) => ({
		url: absoluteUrl(route.path),
		changeFrequency: route.changeFrequency,
		priority: route.priority,
	}));
}
