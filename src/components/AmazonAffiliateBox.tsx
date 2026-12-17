import type { AmazonProductRecommendation } from "@/lib/amazon";
import AmazonButton from "./AmazonButton";

interface AmazonAffiliateBoxProps {
  products: AmazonProductRecommendation[];
  heading?: string;
  subheading?: string;
}

export default function AmazonAffiliateBox({
  products,
  heading = "Top-Value Amazon Picks for This Topic",
  subheading = "Verified real brands and models. Links automatically route to Amazon US (charlielingan-20) or Amazon Spain (charlielingan-21).",
}: AmazonAffiliateBoxProps) {
  if (!products || products.length === 0) return null;

  return (
    <section
      aria-label={heading}
      className="my-10 rounded-[20px] border border-[#e4e4e7] bg-[#faf7f2] p-6 sm:p-7"
    >
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5f733a]">
            Editorial Affiliate Picks
          </p>
          <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#18181b] sm:text-xl">
            {heading}
          </h3>
        </div>
        <p className="text-xs text-[#71717a] sm:max-w-xs sm:text-right">{subheading}</p>
      </div>

      <div className={`grid gap-4 ${products.length > 1 ? "md:grid-cols-2" : "grid-cols-1"}`}>
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col justify-between rounded-2xl border border-[#e4e4e7] bg-white p-5 shadow-[0_8px_24px_-12px_rgba(24,24,27,0.06)]"
          >
            <div>
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-[#f2e5c9] px-2.5 py-0.5 text-[11px] font-semibold text-[#5f4720]">
                  {product.badge}
                </span>
                <span className="text-xs font-semibold text-[#18181b]">{product.priceRange}</span>
              </div>
              <h4 className="font-display text-base font-semibold leading-snug tracking-[-0.015em] text-[#18181b]">
                {product.title}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#52525b]">{product.subtitle}</p>
              <ul className="mt-3 space-y-1.5 text-xs text-[#52525b]">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8d9e4f]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-2">
              <AmazonButton
                queryUS={product.queryUS}
                queryES={product.queryES}
                label={product.ctaLabel}
                className="w-full"
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-[#71717a]">
        As an Amazon Associate, GolfBallBudget.com earns from qualifying purchases at no extra cost to you.
      </p>
    </section>
  );
}
