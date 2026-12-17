import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import TransactionalProductCards from "@/components/TransactionalProductCards";
import ArticleCard from "@/components/ArticleCard";
import { getAmazonProductsForCluster } from "@/lib/amazon";
import {
  getAllRenderableArticles,
  getArticleBySlug,
  getRelatedPublishedArticles,
  hasDiskImage,
  isArticlePublished,
} from "@/lib/articles";
import { getClusterMeta, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllRenderableArticles().map((a) => ({ slug: a.slug }));
}

function formatDate(iso: string): string {
  try {
    return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const published = isArticlePublished(article);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const hasPhoto = Boolean(
    article.type === "transactional" && article.requiresImage && hasDiskImage(article.heroImage)
  );

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: published
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.releaseAt,
      modifiedTime: article.updatedAt || article.releaseAt,
      ...(hasPhoto && article.heroImage
        ? {
            images: [
              {
                url: `${SITE_URL}${article.heroImage}`,
                width: 960,
                height: 540,
                alt: article.heroAlt || article.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const cluster = getClusterMeta(article.cluster);
  const clusterName = cluster?.name || article.cluster.replace(/-/g, " ");
  const related = getRelatedPublishedArticles(article, 6);
  const affiliateBundle = getAmazonProductsForCluster(
    article.cluster,
    article.amazonProductFocus
  );
  const hasHeroPhoto = Boolean(
    article.type === "transactional" && article.requiresImage && hasDiskImage(article.heroImage)
  );

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const tocItems: { id: string; label: string }[] = [
    ...(article.comparisonTable?.rows?.length
      ? [{ id: "comparison-table", label: article.type === "transactional" ? "Quick Model Comparison Table" : article.comparisonTable.caption || "Quick Reference Table" }]
      : []),
    ...(article.type === "transactional" && article.products?.length
      ? [{ id: "model-reviews", label: "In-Depth Amazon Model Reviews" }]
      : []),
    ...article.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(article.buyersGuide ? [{ id: "buyers-guide", label: article.buyersGuide.heading }] : []),
    ...(article.faqs?.length ? [{ id: "faqs", label: "Frequently Asked Questions" }] : []),
  ];

  const jsonLdGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: cluster?.shortName || clusterName,
          item: `${SITE_URL}/category/${article.cluster}/`,
        },
        { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
      ],
    },
    {
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      headline: article.title,
      description: article.metaDescription,
      url: canonicalUrl,
      inLanguage: "en-US",
      datePublished: article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      wordCount: article.wordCount,
      author: {
        "@type": "Organization",
        name: article.author || `${SITE_NAME} Editorial Team`,
        url: `${SITE_URL}/about/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
      ...(hasHeroPhoto && article.heroImage
        ? {
            image: {
              "@type": "ImageObject",
              url: `${SITE_URL}${article.heroImage}`,
              width: 960,
              height: 540,
            },
          }
        : {}),
    },
  ];

  if (article.type === "transactional" && article.products && article.products.length > 0) {
    jsonLdGraph.push({
      "@type": "ItemList",
      "@id": `${canonicalUrl}#itemlist`,
      name: article.title,
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p) => ({
        "@type": "ListItem",
        position: p.rank,
        name: p.brandModel || p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": jsonLdGraph }} />

      <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: cluster?.shortName || clusterName, href: `/category/${article.cluster}/` },
            { label: article.title },
          ]}
        />

        {/* Two Distinct Header Variants: WITH Photo vs Clean Typographic WITHOUT Photo */}
        {hasHeroPhoto && article.heroImage ? (
          <header className="mb-8">
            <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-[#f2e5c9] px-3 py-0.5 font-semibold text-[#5f4720]">
                Buying Guide &amp; Comparison
              </span>
              <Link
                href={`/category/${article.cluster}/`}
                className="font-medium text-[#5f733a] hover:underline"
              >
                {cluster?.shortName || clusterName}
              </Link>
              <span className="text-[#d4d4d8]">·</span>
              <span className="text-[#71717a]">{article.readTimeMinutes} min read</span>
              <span className="text-[#d4d4d8]">·</span>
              <time dateTime={article.releaseAt} className="text-[#71717a]">
                {formatDate(article.releaseAt)}
              </time>
            </div>

            <h1 className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#18181b] sm:text-4xl md:text-[42px]">
              {article.title}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[#52525b]">
              {article.metaDescription}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#71717a]">
              <span>
                By <strong className="font-semibold text-[#18181b]">{article.author}</strong> ·{" "}
                <Link href="/about/" className="underline hover:text-[#18181b]">
                  How we evaluate golf gear
                </Link>
              </span>
              <span>{article.wordCount.toLocaleString()} words</span>
            </div>

            <div className="mt-6 overflow-hidden rounded-[20px] border border-[#e4e4e7] bg-[#faf7f2] shadow-[0_20px_50px_-16px_rgba(24,24,27,0.1)]">
              <img
                src={article.heroImage}
                alt={article.heroAlt || article.title}
                width={960}
                height={540}
                loading="eager"
                decoding="sync"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </header>
        ) : (
          <header className="mb-8 rounded-[20px] border border-[#e4e4e7] bg-gradient-to-b from-[#faf7f2] to-white p-6 sm:p-9">
            <div className="mb-3.5 flex flex-wrap items-center gap-2 text-xs">
              <span
                className="rounded-full px-3 py-0.5 font-semibold"
                style={{
                  backgroundColor: article.type === "transactional" ? "#f2e5c9" : "#eef2e6",
                  color: article.type === "transactional" ? "#5f4720" : "#3f4f24",
                }}
              >
                {article.type === "transactional" ? "Model Comparison" : "Technical Guide"}
              </span>
              <Link
                href={`/category/${article.cluster}/`}
                className="font-medium text-[#5f733a] hover:underline"
              >
                {cluster?.shortName || clusterName}
              </Link>
              <span className="text-[#d4d4d8]">·</span>
              <span className="text-[#71717a]">{article.readTimeMinutes} min read</span>
              <span className="text-[#d4d4d8]">·</span>
              <time dateTime={article.releaseAt} className="text-[#71717a]">
                {formatDate(article.releaseAt)}
              </time>
            </div>

            <h1 className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#18181b] sm:text-4xl">
              {article.title}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[#52525b]">
              {article.metaDescription}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#e4e4e7] pt-4 text-xs text-[#71717a]">
              <span>
                By <strong className="font-semibold text-[#18181b]">{article.author}</strong>
              </span>
              <span className="text-[#d4d4d8]">·</span>
              <Link href="/about/" className="underline hover:text-[#18181b]">
                Editorial methodology
              </Link>
              {article.amazonBrandsModels?.slice(0, 3).map((m) => (
                <span
                  key={m}
                  className="rounded-md border border-[#e4e4e7] bg-white px-2 py-0.5 text-[11px] font-medium text-[#52525b]"
                >
                  {m}
                </span>
              ))}
            </div>
          </header>
        )}

        {/* Transparent Affiliate Disclosure (Required near top of commercial pages) */}
        <p className="mb-6 rounded-xl border border-[#e4e4e7] bg-[#faf7f2]/80 px-4 py-2.5 text-[11px] leading-relaxed text-[#71717a]">
          <strong className="font-semibold text-[#52525b]">Affiliate Disclosure:</strong>{" "}
          {SITE_DOMAIN} is reader-supported. When you buy through Amazon links in this{" "}
          {article.type === "transactional" ? "comparison" : "guide"}, we may earn a small
          commission at zero extra cost to you.{" "}
          <Link href="/affiliate-disclosure/" className="underline hover:text-[#18181b]">
            Learn more
          </Link>
          .
        </p>

        {/* Direct Answer / Quick Verdict Box (Featured Snippet & AI Overview optimized) */}
        <div className="mb-8 rounded-2xl border-l-4 border-[#5f733a] bg-[#f6f9f1] p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4a5b2c]">
            {article.type === "transactional" ? "Quick Verdict" : "Direct Answer"}
          </p>
          <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-[#18181b]">
            {article.directAnswer}
          </p>
        </div>

        {/* Table of Contents (Jump Links) */}
        {tocItems.length > 0 && (
          <nav
            aria-label="Table of Contents"
            className="mb-10 rounded-2xl border border-[#e4e4e7] bg-white p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#71717a]">
              On This Page
            </p>
            <ol className="mt-3 grid gap-1.5 text-sm text-[#52525b] sm:grid-cols-2">
              {tocItems.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex items-baseline gap-2 transition-colors hover:text-[#18181b]"
                  >
                    <span className="text-xs font-semibold text-[#8d9e4f]">{idx + 1}.</span>
                    <span className="underline-offset-2 hover:underline">{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Quick Comparison / Reference Table (Above the fold for transactional) */}
        {article.comparisonTable && article.comparisonTable.rows?.length > 0 && (
          <section id="comparison-table" className="my-10 scroll-mt-24">
            <h2 className="mb-3 font-display text-xl font-semibold tracking-[-0.02em] text-[#18181b] sm:text-2xl">
              {article.comparisonTable.caption || "Quick Specification Comparison"}
            </h2>
            <div className="overflow-hidden rounded-2xl border border-[#e4e4e7] bg-white shadow-[0_8px_24px_-12px_rgba(24,24,27,0.06)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#e4e4e7] bg-[#faf7f2] text-[11px] font-semibold uppercase tracking-[0.05em] text-[#71717a]">
                      {article.comparisonTable.headers.map((h, i) => (
                        <th key={i} className="px-4 py-3">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f4f4f5]">
                    {article.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#faf7f2]/60">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 ${
                              cIdx === 0 ? "font-semibold text-[#18181b]" : "text-[#52525b]"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Deep Individual Product Reviews (Transactional) */}
        {article.type === "transactional" && article.products && article.products.length > 0 && (
          <TransactionalProductCards products={article.products} />
        )}

        {/* Main Editorial Sections */}
        <div className="space-y-10">
          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#18181b]">
                {section.heading}
              </h2>
              <div className="mt-3.5 space-y-4 text-[15.5px] leading-[1.8] text-[#3f3f46]">
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 rounded-xl border border-[#e4e4e7] bg-[#faf7f2]/70 p-4 text-sm leading-relaxed text-[#3f3f46]">
                  {section.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5f733a]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.proTip && (
                <div className="mt-4 rounded-xl border border-[#e2a878]/50 bg-[#fdf8f3] p-4 text-sm leading-relaxed text-[#4b3828]">
                  <strong className="font-semibold text-[#9b4d34]">Caddie Pro Tip: </strong>
                  {section.proTip}
                </div>
              )}

              {section.subheading && (
                <div className="mt-6">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-[#18181b]">
                    {section.subheading}
                  </h3>
                  <div className="mt-2 space-y-3 text-[15px] leading-[1.78] text-[#3f3f46]">
                    {(section.subParagraphs || []).map((sp, i) => (
                      <p key={i}>{sp}</p>
                    ))}
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Buyer's Guide (Transactional) */}
        {article.buyersGuide && (
          <section
            id="buyers-guide"
            className="my-12 scroll-mt-24 rounded-[20px] border border-[#e4e4e7] bg-[#faf7f2] p-6 sm:p-8"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5f733a]">
              Buying Criteria
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] text-[#18181b]">
              {article.buyersGuide.heading}
            </h2>
            <div className="mt-3.5 space-y-3.5 text-[15px] leading-[1.78] text-[#3f3f46]">
              {article.buyersGuide.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {article.buyersGuide.checklist?.length > 0 && (
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {article.buyersGuide.checklist.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 rounded-xl border border-[#e4e4e7] bg-white px-3.5 py-2.5 text-xs font-medium text-[#18181b]"
                  >
                    <span className="mt-0.5 text-[#5f733a]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Contextual Amazon Product Recommendation Card (Mandatory on EVERY page) */}
        <AmazonAffiliateBox products={affiliateBundle} />

        {/* Interactive Calculator Cross-Link CTA */}
        <div className="my-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#18181b] bg-[#18181b] p-6 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#b8c468]">
              Free Interactive Tool
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold">
              Want to see how much you spend per year on golf balls?
            </h3>
            <p className="mt-0.5 text-xs text-[#a1a1aa]">
              Plug your rounds/month and lost balls into our live calculator to compare annual savings.
            </p>
          </div>
          <Link
            href="/#calculator"
            className="shrink-0 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#18181b] transition-colors hover:bg-[#f2e5c9]"
          >
            Open Calculator →
          </Link>
        </div>

        {/* FAQs */}
        {article.faqs && article.faqs.length > 0 && (
          <section id="faqs" className="my-12 scroll-mt-24">
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.025em] text-[#18181b]">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {article.faqs.map((faq, i) => (
                <details
                  key={i}
                  className="golf-faq rounded-2xl border border-[#e4e4e7] bg-white px-5 py-4 open:bg-[#faf7f2]"
                >
                  <summary className="flex items-center justify-between gap-4 font-display text-sm font-semibold text-[#18181b] sm:text-base">
                    <span>{faq.question}</span>
                    <svg
                      className="faq-chevron h-4 w-4 shrink-0 text-[#71717a] transition-transform duration-200"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#52525b]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* E-E-A-T Author & Ownership Box */}
        <div className="my-10 rounded-2xl border border-[#e4e4e7] bg-[#faf7f2] p-5 text-xs leading-relaxed text-[#52525b]">
          <p className="font-display text-sm font-semibold text-[#18181b]">
            {article.author || `${SITE_NAME} Editorial Team`}
          </p>
          <p className="mt-1">
            We cross-check published manufacturer compression, cover chemistry, dimple geometry, USGA
            conformance rules, and independent launch-monitor data to help everyday US golfers lower
            their cost per round. {SITE_DOMAIN} is published by {LEGAL_OWNER.name} ({LEGAL_OWNER.location}).
          </p>
        </div>

        {/* Dynamic Progressive Interlinking (Published Articles ONLY) */}
        {related.length > 0 && (
          <section className="mt-14 border-t border-[#e4e4e7] pt-10">
            <h2 className="mb-6 font-display text-2xl font-semibold tracking-[-0.025em] text-[#18181b]">
              Related Guides &amp; Comparisons
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <ArticleCard key={rel.slug} article={rel} showPhoto={false} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
