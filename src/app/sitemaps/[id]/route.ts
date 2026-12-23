import { getPublishedArticles } from "@/lib/articles";
import { CARDS_PER_PAGE, CLUSTERS, LAUNCH_DATE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildUrlset(entries: { loc: string; lastmod: string; priority: string }[]): string {
  const body = entries
    .map(
      (e) => `  <url>
    <loc>${escapeXml(e.loc)}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const cleanId = id.replace(/\.xml$/, "");
  const published = getPublishedArticles();

  let entries: { loc: string; lastmod: string; priority: string }[] = [];

  if (cleanId === "core") {
    const latestAll =
      published
        .map((a) => a.releaseAt)
        .filter(Boolean)
        .sort()
        .pop() || LAUNCH_DATE;

    entries.push({ loc: `${SITE_URL}/`, lastmod: latestAll, priority: "1.0" });
    entries.push({ loc: `${SITE_URL}/guides/`, lastmod: latestAll, priority: "0.8" });

    for (const c of CLUSTERS) {
      const cArts = published.filter((a) => a.cluster === c.id);
      const cLatest =
        cArts
          .map((a) => a.releaseAt)
          .filter(Boolean)
          .sort()
          .pop() || LAUNCH_DATE;
      entries.push({
        loc: `${SITE_URL}/category/${c.id}/`,
        lastmod: cLatest,
        priority: "0.8",
      });

      const totalPages = Math.ceil(cArts.length / CARDS_PER_PAGE);
      for (let p = 2; p <= totalPages; p++) {
        entries.push({
          loc: `${SITE_URL}/category/${c.id}/page/${p}/`,
          lastmod: cLatest,
          priority: "0.6",
        });
      }
    }

    for (const staticPath of [
      "/about/",
      "/affiliate-disclosure/",
      "/carlos-eden-lingan-borja/",
      "/privacy-policy/",
      "/terms-of-service/",
      "/contact/",
    ]) {
      entries.push({
        loc: `${SITE_URL}${staticPath}`,
        lastmod: LAUNCH_DATE,
        priority: "0.4",
      });
    }
  } else {
    const cluster = CLUSTERS.find((c) => c.id === cleanId);
    if (!cluster) {
      return new Response("Not Found", { status: 404 });
    }
    entries = published
      .filter((a) => a.cluster === cluster.id)
      .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id)
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.releaseAt || LAUNCH_DATE,
        priority: a.requiresImage ? "0.9" : a.type === "transactional" ? "0.8" : "0.7",
      }));
  }

  return new Response(buildUrlset(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
