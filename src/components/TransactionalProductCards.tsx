import type { ProductReviewItem } from "@/lib/articles";
import AmazonButton from "./AmazonButton";

export default function TransactionalProductCards({
  products,
}: {
  products: ProductReviewItem[];
}) {
  if (!products || products.length === 0) return null;

  return (
    <section id="model-reviews" className="my-12 scroll-mt-24 space-y-6">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5f733a]">
          Hands-On Brand &amp; Model Breakdown
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-[#18181b] sm:text-3xl">
          In-Depth Amazon Model Reviews
        </h2>
      </div>

      <div className="space-y-6">
        {products.map((item) => (
          <article
            key={`${item.rank}-${item.brandModel}`}
            className="teeshift-card overflow-hidden p-6 sm:p-7"
          >
            <div className="flex flex-col gap-3 border-b border-[#f4f4f5] pb-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#18181b] px-2 text-xs font-bold text-white">
                    #{item.rank}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#f2e5c9] px-2.5 py-0.5 text-[11px] font-semibold text-[#5f4720]">
                    {item.badge}
                  </span>
                  <span className="text-xs font-semibold text-[#5f733a]">{item.priceTier}</span>
                </div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#18181b]">
                  {item.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#71717a]">
                  Best for: <span className="text-[#18181b]">{item.bestFor}</span>
                </p>
              </div>

              <div className="shrink-0">
                <AmazonButton
                  queryUS={item.amazonQueryUS}
                  queryES={item.amazonQueryES}
                  label="Check Price on Amazon"
                />
              </div>
            </div>

            {item.keySpecs?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.keySpecs.map((spec, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg border border-[#e4e4e7] bg-[#faf7f2] px-2.5 py-1 text-xs font-medium text-[#52525b]"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            )}

            <p className="mt-4 text-[15px] leading-[1.75] text-[#3f3f46]">{item.analysis}</p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#dce4cd] bg-[#f6f9f1] p-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#4a5b2c]">
                  What We Like
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#3f3f46]">
                  {(item.pros || []).map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold text-[#5f733a]">+</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-[#eed9d2] bg-[#fcf6f4] p-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#9b4d34]">
                  Trade-Offs to Know
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#3f3f46]">
                  {(item.cons || []).map((con, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold text-[#d4846a]">−</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
