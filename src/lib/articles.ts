import "server-only";
import fs from "node:fs";
import path from "node:path";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  proTip?: string;
  subheading?: string;
  subParagraphs?: string[];
}

export interface ComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ProductReviewItem {
  rank: number;
  brandModel: string;
  name: string;
  badge: string;
  bestFor: string;
  priceTier: string;
  keySpecs: string[];
  analysis: string;
  pros: string[];
  cons: string[];
  amazonQueryUS: string;
  amazonQueryES: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GolfArticle {
  id: number;
  type: "informational" | "transactional";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  metaDescription: string;
  seoStatus: "indexed" | "vault";
  releaseAt: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  wordCount: number;
  readTimeMinutes: number;
  directAnswer: string;
  requiresImage: boolean;
  heroImage: string | null;
  heroAlt: string | null;
  amazonBrandsModels: string[];
  comparisonTable: ComparisonTable;
  sections: ArticleSection[];
  products?: ProductReviewItem[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
    checklist: string[];
  };
  faqs: FaqItem[];
  amazonProductFocus: string;
  relatedSlugs: string[];
}

/** Lightweight client-safe summary DTO — never serializes full article bodies into client bundles. */
export interface ArticleCardDTO {
  id: number;
  type: "informational" | "transactional";
  cluster: string;
  slug: string;
  title: string;
  metaDescription: string;
  releaseAt: string;
  wordCount: number;
  readTimeMinutes: number;
  requiresImage: boolean;
  heroImage: string | null;
  heroAlt: string | null;
  amazonBrandsModels: string[];
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");
const PUBLIC_DIR = path.join(process.cwd(), "public");

let cacheMap: Map<string, GolfArticle> | null = null;
let cacheList: GolfArticle[] | null = null;

function ensureCache(): void {
  if (cacheMap && cacheList) return;
  cacheMap = new Map<string, GolfArticle>();
  cacheList = [];
  if (!fs.existsSync(ARTICLES_DIR)) return;

  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
      const parsed = JSON.parse(raw) as GolfArticle;
      if (parsed && parsed.slug) {
        cacheMap.set(parsed.slug, parsed);
        cacheList.push(parsed);
      }
    } catch {
      // skip malformed files
    }
  }
  cacheList.sort((a, b) => a.id - b.id);
}

export function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Dynamically evaluates whether an article is published & indexable for the current ISR cycle.
 * - Day-1 "indexed" articles are always published.
 * - Scheduled "vault" articles unlock automatically once todayIso >= article.releaseAt
 *   (unless paused via VAULT_DRIP_DISABLED="true" or VAULT_PAUSE_UNTIL="YYYY-MM-DD").
 */
export function isArticlePublished(
  article: Pick<GolfArticle, "seoStatus" | "releaseAt">,
  todayIso: string = getTodayIso()
): boolean {
  const status = article.seoStatus ?? "indexed";
  if (status === "indexed") return true;
  if (status !== "vault" || !article.releaseAt) return false;
  if (process.env.VAULT_DRIP_DISABLED === "true") return false;
  const pauseUntil = (process.env.VAULT_PAUSE_UNTIL || "").trim();
  if (pauseUntil && todayIso < pauseUntil) return false;
  return todayIso >= article.releaseAt;
}

export function hasDiskImage(heroImage?: string | null): boolean {
  if (!heroImage || typeof heroImage !== "string") return false;
  const clean = heroImage.replace(/^\/+/, "");
  return fs.existsSync(path.join(PUBLIC_DIR, clean));
}

export function toArticleCardDTO(a: GolfArticle): ArticleCardDTO {
  const validPhoto = Boolean(a.type === "transactional" && a.requiresImage && hasDiskImage(a.heroImage));
  return {
    id: a.id,
    type: a.type,
    cluster: a.cluster,
    slug: a.slug,
    title: a.title,
    metaDescription: a.metaDescription,
    releaseAt: a.releaseAt,
    wordCount: a.wordCount,
    readTimeMinutes: a.readTimeMinutes,
    requiresImage: validPhoto,
    heroImage: validPhoto ? a.heroImage : null,
    heroAlt: validPhoto ? a.heroAlt : null,
    amazonBrandsModels: Array.isArray(a.amazonBrandsModels) ? a.amazonBrandsModels.slice(0, 4) : [],
  };
}

export function getAllRenderableArticles(): GolfArticle[] {
  ensureCache();
  return cacheList || [];
}

export function getArticleBySlug(slug: string): GolfArticle | undefined {
  ensureCache();
  return cacheMap?.get(slug);
}

export function getPublishedArticles(todayIso: string = getTodayIso()): GolfArticle[] {
  return getAllRenderableArticles().filter((a) => isArticlePublished(a, todayIso));
}

/**
 * Returns ONLY published Day-1 flagship transactional articles with a verified local .webp photo.
 * Used exclusively for the Homepage featured photo showcase (0 placeholders, 0 image-less cards).
 */
export function getPublishedImageTransactionalArticles(
  todayIso: string = getTodayIso()
): ArticleCardDTO[] {
  return getPublishedArticles(todayIso)
    .filter((a) => a.type === "transactional" && a.requiresImage && hasDiskImage(a.heroImage))
    .map(toArticleCardDTO);
}

export function getPublishedArticlesByCluster(
  cluster: string,
  todayIso: string = getTodayIso()
): GolfArticle[] {
  return getPublishedArticles(todayIso)
    .filter((a) => a.cluster === cluster)
    .sort((a, b) => Number(b.requiresImage) - Number(a.requiresImage) || b.releaseAt.localeCompare(a.releaseAt) || a.id - b.id);
}

/**
 * Dynamic progressive interlinking: ALWAYS returns ONLY currently published articles,
 * preferring curated relatedSlugs, then same-cluster published siblings, then cross-cluster pillars.
 * Guarantees 0 links to future noindex vault pages and 0 orphan pages once unlocked.
 */
export function getRelatedPublishedArticles(
  article: GolfArticle,
  limit = 6,
  todayIso: string = getTodayIso()
): ArticleCardDTO[] {
  const published = getPublishedArticles(todayIso);
  const pubMap = new Map(published.map((a) => [a.slug, a]));
  const picked: GolfArticle[] = [];
  const seen = new Set<string>([article.slug]);

  for (const relSlug of article.relatedSlugs || []) {
    if (seen.has(relSlug)) continue;
    const found = pubMap.get(relSlug);
    if (found) {
      picked.push(found);
      seen.add(relSlug);
    }
    if (picked.length >= limit) break;
  }

  if (picked.length < limit) {
    const sameCluster = published.filter((a) => a.cluster === article.cluster && !seen.has(a.slug));
    // Prioritize newest unlocked or opposite-type siblings for fresh inbound equity
    sameCluster.sort((a, b) => b.releaseAt.localeCompare(a.releaseAt) || a.id - b.id);
    for (const a of sameCluster) {
      picked.push(a);
      seen.add(a.slug);
      if (picked.length >= limit) break;
    }
  }

  if (picked.length < limit) {
    const flagship = published.filter((a) => !seen.has(a.slug) && a.requiresImage);
    for (const a of flagship) {
      picked.push(a);
      seen.add(a.slug);
      if (picked.length >= limit) break;
    }
  }

  return picked.slice(0, limit).map(toArticleCardDTO);
}
