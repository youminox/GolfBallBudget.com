import type { Metadata } from "next";
import Link from "next/link";
import TeeshiftHero from "@/components/TeeshiftHero";
import GolfBallMatcherComparator from "@/components/GolfBallMatcherComparator";
import ArticleCard from "@/components/ArticleCard";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import JsonLd from "@/components/JsonLd";
import { CATALOG } from "@/lib/amazon";
import {
  getPublishedArticles,
  getPublishedImageTransactionalArticles,
  toArticleCardDTO,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Golf Ball Spend Calculator, Matcher & Amazon Reviews`,
  description:
    "Estimate your monthly and annual golf ball spend, match your swing speed to 20 real Amazon golf ball models, and compare Titleist, Callaway, TaylorMade, Bridgestone, and Srixon gear.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const MARQUEE_ROW_1 = [
  "Titleist Pro V1 vs. TruFeel",
  "Callaway Supersoft (38 Comp.)",
  "TaylorMade Distance+ ($1.67/ball)",
  "Srixon Q-Star Tour Cast Urethane",
  "Bridgestone e12 Contact",
  "Kirkland Signature V3 Tested",
  "Vice Pro DTC Value",
  "5A Mint Recycled vs. Refurbished",
];

const MARQUEE_ROW_2 = [
  "FootJoy WeatherSof 2-Pack",
  "Callaway 300 Pro Slope Laser",
  "Redtiger 1200Y Budget Rangefinder",
  "Sun Mountain C-130 Cart Bag",
  "Clicgear 4.0 Push Carts",
  "GoSports 5x4 Hitting Mats",
  "Spornia SPG-7 Practice Nets",
  "18ft Telescopic Ball Retrievers",
];

const HOME_FAQS = [
  {
    q: "How much does the average US golfer spend on golf balls each year?",
    a: "A recreational golfer playing 4 rounds per month and losing 2.5 balls per round uses roughly 10 dozens per year. Playing $55 tour boxes costs $550/year, while switching to a $25 soft 2-piece ball like the Callaway Supersoft or Srixon Soft Feel drops that to $250/year—saving $300 annually without losing a single round.",
  },
  {
    q: "Are 5A Mint recycled golf balls better than refurbished (refinished) balls?",
    a: "Yes—by a wide margin. Recycled 5A (AAAAA) Mint balls are simply retrieved, washed, and graded while keeping their original factory urethane or ionomer cover and dimple geometry intact. Refurbished balls are chemically stripped, sanded, and repainted, which alters aerodynamic lift, reduces carry distance, and can disguise mismatched underlying cores.",
  },
  {
    q: "At what handicap should a golfer switch from 2-piece ionomer to cast urethane?",
    a: "Most golfers see measurable scoring benefits from cast urethane (such as Srixon Q-Star Tour, Vice Pro, or Titleist Pro V1) once they break 90 consistently, lose fewer than 1.5 balls per round, and strike partial wedges crisply enough to hold firm greens. Above a 15–18 handicap, lower driver side-spin and lower cost per lost ball make 2-piece models the smarter pick.",
  },
  {
    q: "Does a slower swing speed really need a low-compression golf ball?",
    a: "Low-compression balls (34–60 compression) do not automatically fly farther on pure center strikes, but they deliver noticeably softer acoustic feel, lower long-game side-spin on slight slices, and higher launch for golfers swinging under 90 mph—plus huge savings compared to $55 firm tour balls.",
  },
];

export default function HomePage() {
  const published = getPublishedArticles();
  const imageReviews = getPublishedImageTransactionalArticles();
  const latestInformational = published
    .filter((a) => a.type === "informational")
    .sort((a, b) => b.releaseAt.localeCompare(a.releaseAt) || a.id - b.id)
    .slice(0, 6)
    .map(toArticleCardDTO);

  const countByCluster = new Map<string, number>();
  for (const art of published) {
    countByCluster.set(art.cluster, (countByCluster.get(art.cluster) || 0) + 1);
  }

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
        inLanguage: "en-US",
        description:
          "Interactive golf ball budget calculator, 20-model ball matcher, and real Amazon equipment comparisons for US golfers.",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        email: LEGAL_OWNER.email,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={ld} />

      {/* 1. Sunlit Teeshift Desert Golf Hero + Floating Budget Calculator */}
      <TeeshiftHero
        activeCount={published.length}
        imageReviewCount={imageReviews.length}
      />

      {/* 2. Dual Counter-Directional 60fps Marquee Ribbon */}
      <div className="marquee-wrap overflow-hidden border-y border-[#e4e4e7] bg-[#faf7f2] py-4 select-none">
        <div className="marquee-track-left gap-3">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
            <span
              key={`r1-${i}`}
              className="mx-1.5 inline-flex items-center gap-2 rounded-full border border-[#e4e4e7] bg-white px-4 py-1.5 text-xs font-medium text-[#18181b]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#8d9e4f]" />
              {item}
            </span>
          ))}
        </div>
        <div className="marquee-track-right mt-2.5 gap-3">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
            <span
              key={`r2-${i}`}
              className="mx-1.5 inline-flex items-center gap-2 rounded-full border border-[#e4e4e7] bg-white/80 px-4 py-1.5 text-xs font-medium text-[#52525b]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4846a]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Mandatory Featured Photo Buying Guides Gallery (EXCLUSIVELY verified .webp photo articles) */}
      {imageReviews.length > 0 && (
        <section id="photo-guides" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5f733a]">
                Flagship Visual Comparisons · {imageReviews.length} Live
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-[#18181b] sm:text-3xl">
                Featured Golf Ball &amp; Gear Buying Guides
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#52525b]">
                Our highest-impact side-by-side comparisons of real Amazon brands and models—complete
                with compression specs, spin trade-offs, and annual cost-per-dozen math.
              </p>
            </div>
            <Link href="/guides/" className="btn-outline self-start text-xs sm:self-auto">
              View all {published.length} live guides →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {imageReviews.map((article, idx) => (
              <ArticleCard
                key={article.slug}
                article={article}
                showPhoto={true}
                priority={idx < 3}
              />
            ))}
          </div>
        </section>
      )}

      {/* 4. Interactive 20-Model Golf Ball Matcher & Spec Comparator */}
      <div className="border-y border-[#e4e4e7] bg-[#faf7f2]/65">
        <GolfBallMatcherComparator />
      </div>

      {/* 5. 8 Semantic Editorial Hubs */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5f733a]">
            Structured Knowledge Silos
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-[#18181b] sm:text-3xl">
            Explore by Category
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((cluster) => {
            const count = countByCluster.get(cluster.id) || 0;
            return (
              <Link
                key={cluster.id}
                href={`/category/${cluster.id}/`}
                className="group teeshift-card teeshift-card-hover flex flex-col justify-between p-5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: cluster.accent }}
                    />
                    <span className="rounded-full bg-[#faf7f2] px-2.5 py-0.5 text-[11px] font-semibold text-[#52525b] border border-[#e4e4e7]">
                      {count} live
                    </span>
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#71717a]">
                    {cluster.eyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold leading-snug tracking-[-0.015em] text-[#18181b] group-hover:text-[#5f733a]">
                    {cluster.name}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#52525b]">
                    {cluster.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#18181b]">
                  Open hub <span aria-hidden="true">→</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. Latest Informational Guides (Clean Typographic Cards — 0 Images) */}
      {latestInformational.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5f733a]">
                Physics, Economics &amp; Rules
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-[#18181b] sm:text-3xl">
                Latest Golf Ball &amp; Gear Guides
              </h2>
            </div>
            <Link href="/category/golf-ball-budget-and-economics/" className="text-xs font-semibold text-[#18181b] hover:text-[#5f733a]">
              Explore economics hub →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestInformational.map((art) => (
              <ArticleCard key={art.slug} article={art} showPhoto={false} />
            ))}
          </div>
        </section>
      )}

      {/* 7. Homepage Top Amazon Picks */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AmazonAffiliateBox
          products={[CATALOG.CALLAWAY_SUPERSOFT, CATALOG.SRIXON_Q_STAR_TOUR]}
          heading="Two Highest-ROI Golf Balls on Amazon Right Now"
          subheading="Our top 2-piece soft value pick and top cast-urethane alternative to $55 tour boxes."
        />
      </div>

      {/* 8. Home FAQs */}
      <section className="mx-auto max-w-4xl px-4 pt-8 sm:px-6">
        <div className="mb-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5f733a]">
            Quick Answers
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-[#18181b] sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-3">
          {HOME_FAQS.map((faq, i) => (
            <details
              key={i}
              className="golf-faq rounded-2xl border border-[#e4e4e7] bg-white px-5 py-4 transition-colors open:bg-[#faf7f2]"
            >
              <summary className="flex items-center justify-between gap-4 font-display text-sm font-semibold text-[#18181b] sm:text-base">
                <span>{faq.q}</span>
                <svg
                  className="faq-chevron h-4 w-4 shrink-0 text-[#71717a] transition-transform duration-200"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[#52525b]">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
