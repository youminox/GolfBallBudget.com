import Link from "next/link";
import type { ArticleCardDTO } from "@/lib/articles";
import { getClusterMeta } from "@/lib/site";

interface ArticleCardProps {
  article: ArticleCardDTO;
  showPhoto?: boolean;
  priority?: boolean;
}

export default function ArticleCard({
  article,
  showPhoto = false,
  priority = false,
}: ArticleCardProps) {
  const cluster = getClusterMeta(article.cluster);
  const isTransactional = article.type === "transactional";
  const hasValidPhoto = Boolean(showPhoto && isTransactional && article.requiresImage && article.heroImage);

  return (
    <Link
      href={`/${article.slug}/`}
      className="group teeshift-card teeshift-card-hover flex h-full flex-col overflow-hidden"
    >
      {hasValidPhoto && article.heroImage && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#faf7f2]">
          <img
            src={article.heroImage}
            alt={article.heroAlt || article.title}
            width={960}
            height={540}
            loading={priority ? "eager" : "lazy"}
            decoding={priority ? "sync" : "async"}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/92 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#18181b] backdrop-blur-sm border border-[#e4e4e7]">
            {cluster?.shortName || "Buying Guide"}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="mb-2.5 flex flex-wrap items-center gap-2 text-[11px]">
            {!hasValidPhoto && (
              <span
                className="inline-flex items-center rounded-full px-2.5 py-0.5 font-semibold"
                style={{
                  backgroundColor: isTransactional ? "#f2e5c9" : "#eef2e6",
                  color: isTransactional ? "#5f4720" : "#3f4f24",
                }}
              >
                {isTransactional ? "Review & Compare" : "Guide"}
              </span>
            )}
            <span className="text-[#71717a]">{cluster?.shortName}</span>
            <span aria-hidden="true" className="text-[#d4d4d8]">·</span>
            <span className="text-[#71717a]">{article.readTimeMinutes} min read</span>
          </div>

          <h3 className="font-display text-[17px] font-semibold leading-snug tracking-[-0.02em] text-[#18181b] transition-colors group-hover:text-[#5f733a]">
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#52525b]">
            {article.metaDescription}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#f4f4f5] pt-3 text-xs font-medium text-[#18181b]">
          <span className="text-[#71717a]">
            {article.amazonBrandsModels.length > 0 && isTransactional
              ? `${article.amazonBrandsModels.length}+ models compared`
              : `${article.wordCount.toLocaleString()} words`}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold transition-transform group-hover:translate-x-0.5">
            {isTransactional ? "Read comparison" : "Read guide"}
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
