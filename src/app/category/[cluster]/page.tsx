import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import JsonLd from "@/components/JsonLd";
import { getAmazonProductsForCluster } from "@/lib/amazon";
import { getPublishedArticlesByCluster, toArticleCardDTO } from "@/lib/articles";
import { CARDS_PER_PAGE, CLUSTERS, getClusterMeta, SITE_URL } from "@/lib/site";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId } = await params;
  const cluster = getClusterMeta(clusterId);
  if (!cluster) return {};

  const canonicalUrl = `${SITE_URL}/category/${cluster.id}/`;
  return {
    title: `${cluster.name} — Reviews & Guides`,
    description: cluster.description,
    alternates: { canonical: canonicalUrl },
    robots: { index: true, follow: true },
  };
}

export default async function CategoryHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster: clusterId } = await params;
  const cluster = getClusterMeta(clusterId);
  if (!cluster) notFound();

  const all = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(all.length / CARDS_PER_PAGE));
  const slice = all.slice(0, CARDS_PER_PAGE).map(toArticleCardDTO);
  const amazonPicks = getAmazonProductsForCluster(cluster.id);

  const canonicalUrl = `${SITE_URL}/category/${cluster.id}/`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: cluster.name, item: canonicalUrl },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <JsonLd data={ld} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: cluster.shortName }]} />

      <header className="mb-10 rounded-[20px] border border-[#e4e4e7] bg-[#faf7f2] p-6 sm:p-9">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5f733a]">
          {cluster.eyebrow} · {all.length} Published {all.length === 1 ? "Article" : "Articles"}
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-[-0.03em] text-[#18181b] sm:text-4xl">
          {cluster.name}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#52525b] sm:text-base">
          {cluster.description}
        </p>
      </header>

      {slice.length === 0 ? (
        <div className="rounded-2xl border border-[#e4e4e7] bg-white p-10 text-center text-sm text-[#52525b]">
          New guides in this hub are publishing shortly. Explore our{" "}
          <Link href="/" className="font-semibold text-[#18181b] underline">
            Golf Ball Budget Calculator
          </Link>{" "}
          or browse other hubs below.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {slice.map((art) => (
            <ArticleCard key={art.slug} article={art} showPhoto={art.requiresImage} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2 text-xs">
          <span className="rounded-lg bg-[#18181b] px-3 py-2 font-semibold text-white">1</span>
          {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) => (
            <Link
              key={p}
              href={`/category/${cluster.id}/page/${p}/`}
              className="rounded-lg border border-[#e4e4e7] bg-white px-3 py-2 font-medium text-[#18181b] hover:bg-[#faf7f2]"
            >
              {p}
            </Link>
          ))}
          <Link
            href={`/category/${cluster.id}/page/2/`}
            className="rounded-lg border border-[#e4e4e7] bg-white px-3 py-2 font-semibold text-[#18181b] hover:bg-[#faf7f2]"
          >
            Next →
          </Link>
        </nav>
      )}

      <AmazonAffiliateBox products={amazonPicks} />
    </div>
  );
}
