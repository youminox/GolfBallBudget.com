import { getPublishedArticles } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function latestDate(dates: string[]): string {
  const valid = dates.filter(Boolean).sort();
  return valid.length > 0 ? valid[valid.length - 1] : LAUNCH_DATE;
}

export async function GET() {
  const published = getPublishedArticles();
  const allLatest = latestDate(published.map((a) => a.releaseAt));

  const clusterEntries = CLUSTERS.map((c) => {
    const cDates = published.filter((a) => a.cluster === c.id).map((a) => a.releaseAt);
    return `  <sitemap>
    <loc>${SITE_URL}/sitemaps/${c.id}.xml</loc>
    <lastmod>${latestDate(cDates)}</lastmod>
  </sitemap>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemaps/core.xml</loc>
    <lastmod>${allLatest}</lastmod>
  </sitemap>
${clusterEntries}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
