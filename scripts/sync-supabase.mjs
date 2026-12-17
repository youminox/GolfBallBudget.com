#!/usr/bin/env node
/**
 * Syncs GolfBallBudget.com article summaries to Supabase (`golfballbudget_articles`)
 * via the `golfballbudget-chat` Edge Function `sync_articles` action.
 */
import fs from "node:fs";
import path from "node:path";

const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/golfballbudget-chat";
const SYNC_KEY = "gbb-sync-2026";
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

const CLUSTER_NAMES = {
  "budget-and-distance-golf-balls": "Budget, Soft-Feel & Distance Golf Balls",
  "tour-and-urethane-golf-balls": "Tour Urethane, DTC Value & Brand Lineups",
  "golf-ball-comparisons": "Head-to-Head Golf Ball Showdowns (VS)",
  "golf-gloves-and-rangefinders": "Golf Gloves, Laser Rangefinders & GPS",
  "golf-bags-mats-and-accessories": "Golf Bags, Push Carts, Mats & Retrievers",
  "golf-ball-budget-and-economics": "Golf Ball Cost, Recycled Grades & Smart Buying",
  "golf-ball-physics-and-fitting": "Compression, Cover Physics & Swing-Speed Fitting",
  "ball-care-and-loss-prevention": "Ball Care, USGA Rules & Anti-Loss Strategy",
};

const todayIso = new Date().toISOString().slice(0, 10);
if (!fs.existsSync(ARTICLES_DIR)) {
  console.error("Missing src/content/articles directory");
  process.exit(1);
}

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
const rows = files.map((f) => {
  const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
  const isActive =
    a.seoStatus === "indexed" ||
    (a.seoStatus === "vault" && Boolean(a.releaseAt) && todayIso >= a.releaseAt);
  return {
    slug: a.slug,
    title: a.title,
    category: a.cluster,
    category_name: CLUSTER_NAMES[a.cluster] || a.cluster,
    excerpt: a.metaDescription,
    featured_image: a.heroImage || null,
    read_time: `${a.readTimeMinutes} min read`,
    search_text: `${a.title} ${a.primaryKeyword} ${(a.secondaryKeywords || []).join(" ")} ${(a.amazonBrandsModels || []).join(" ")}`.toLowerCase(),
    active: isActive,
    updated_at: new Date().toISOString(),
  };
});

const CHUNK = 100;
let synced = 0;
for (let i = 0; i < rows.length; i += CHUNK) {
  const slice = rows.slice(i, i + CHUNK);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-sync-key": SYNC_KEY,
    },
    body: JSON.stringify({ action: "sync_articles", articles: slice }),
  });
  const json = await res.json();
  if (!res.ok || !json.ok) {
    console.error("Sync failed on chunk", i, json);
    process.exit(1);
  }
  synced += json.synced || slice.length;
  console.log(`Synced ${synced} / ${rows.length} articles to Supabase...`);
}
console.log(
  `SUPABASE SYNC COMPLETE: ${synced} articles registered (${rows.filter((r) => r.active).length} active today, ${rows.filter((r) => !r.active).length} in vault).`
);
