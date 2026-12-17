import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import { getAllRenderableArticles, getPublishedArticlesByCluster, toArticleCardDTO } from "@/lib/articles";
import { CARDS_PER_PAGE, CLUSTERS, getClusterMeta, SITE_URL } from "@/lib/site";

export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  const allRenderable = getAllRenderableArticles();
  const params: { cluster: string; page: string }[] = [];
  for (const c of CLUSTERS) {
    const count = allRenderable.filter((a) => a.cluster === c.id).length;
    const pages = Math.max(1, Math.ceil(count / CARDS_PER_PAGE));
    for (let p = 2; p <= pages; p++) {
      params.push({ cluster: c.id, page: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterMeta(clusterId);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 2) return {};

  return {
    title: `${cluster.name} — Page ${pageNum}`,
    description: cluster.description,
    alternates: { canonical: `${SITE_URL}/category/${cluster.id}/page/${pageNum}/` },
    robots: { index: true, follow: true },
  };
}

export default async function CategoryPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterMeta(clusterId);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const all = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(all.length / CARDS_PER_PAGE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * CARDS_PER_PAGE;
  const slice = all.slice(start, start + CARDS_PER_PAGE).map(toArticleCardDTO);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: cluster.shortName, href: `/category/${cluster.id}/` },
          { label: `Page ${pageNum}` },
        ]}
      />

      <header className="mb-8">
        <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#18181b]">
          {cluster.name} — Page {pageNum}
        </h1>
        <p className="mt-1 text-sm text-[#71717a]">
          Showing {start + 1}–{Math.min(start + CARDS_PER_PAGE, all.length)} of {all.length} published guides.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <ArticleCard key={art.slug} article={art} showPhoto={art.requiresImage} />
        ))}
      </div>

      <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2 text-xs">
        <Link
          href={pageNum === 2 ? `/category/${cluster.id}/` : `/category/${cluster.id}/page/${pageNum - 1}/`}
          className="rounded-lg border border-[#e4e4e7] bg-white px-3 py-2 font-semibold text-[#18181b] hover:bg-[#faf7f2]"
        >
          ← Previous
        </Link>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) =>
          p === pageNum ? (
            <span key={p} className="rounded-lg bg-[#18181b] px-3 py-2 font-semibold text-white">
              {p}
            </span>
          ) : (
            <Link
              key={p}
              href={p === 1 ? `/category/${cluster.id}/` : `/category/${cluster.id}/page/${p}/`}
              className="rounded-lg border border-[#e4e4e7] bg-white px-3 py-2 font-medium text-[#18181b] hover:bg-[#faf7f2]"
            >
              {p}
            </Link>
          )
        )}
        {pageNum < totalPages && (
          <Link
            href={`/category/${cluster.id}/page/${pageNum + 1}/`}
            className="rounded-lg border border-[#e4e4e7] bg-white px-3 py-2 font-semibold text-[#18181b] hover:bg-[#faf7f2]"
          >
            Next →
          </Link>
        )}
      </nav>
    </div>
  );
}
