import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { CATALOG } from "@/lib/amazon";
import { getPublishedArticles, toArticleCardDTO } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `All Published Golf Ball & Gear Guides`,
  description: `Browse every active golf ball review, head-to-head comparison, and cost-saving guide published on ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/guides/` },
  robots: { index: true, follow: true },
};

export default function GuidesIndexPage() {
  const published = getPublishedArticles();

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "All Guides" }]} />

      <header className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5f733a]">
          Editorial Directory · {published.length} Active Guides
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-[-0.03em] text-[#18181b] sm:text-4xl">
          All Golf Ball Reviews &amp; Guides
        </h1>
        <div className="mt-4 flex flex-wrap gap-2">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="rounded-full border border-[#e4e4e7] bg-[#faf7f2] px-3 py-1 text-xs font-medium text-[#18181b] transition-colors hover:border-[#18181b]"
            >
              {c.shortName}
            </Link>
          ))}
        </div>
      </header>

      <div className="space-y-12">
        {CLUSTERS.map((c) => {
          const items = published
            .filter((a) => a.cluster === c.id)
            .sort((a, b) => Number(b.requiresImage) - Number(a.requiresImage) || b.releaseAt.localeCompare(a.releaseAt))
            .slice(0, 6)
            .map(toArticleCardDTO);
          const totalInCluster = published.filter((a) => a.cluster === c.id).length;
          if (items.length === 0) return null;

          return (
            <section key={c.id} className="border-t border-[#e4e4e7] pt-8">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#18181b] sm:text-2xl">
                    {c.name}
                  </h2>
                  <p className="text-xs text-[#71717a]">{totalInCluster} published in this hub</p>
                </div>
                <Link
                  href={`/category/${c.id}/`}
                  className="shrink-0 text-xs font-semibold text-[#5f733a] hover:underline"
                >
                  View all {totalInCluster} →
                </Link>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((art) => (
                  <ArticleCard key={art.slug} article={art} showPhoto={art.requiresImage} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <AmazonAffiliateBox products={[CATALOG.CALLAWAY_SUPERSOFT, CATALOG.PROWITHLIN_RETRIEVER]} />
    </div>
  );
}
