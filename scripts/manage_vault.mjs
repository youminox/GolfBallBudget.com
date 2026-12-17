#!/usr/bin/env node
/**
 * Inspect or manually release scheduled articles from the GolfBallBudget.com ISR SEO Vault.
 *
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs status --as-of 2027-02-15
 *   node scripts/manage_vault.mjs release --count 5
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

function getTodayIso() {
  return new Date().toISOString().slice(0, 10);
}

function loadPlan() {
  if (!fs.existsSync(PLAN_PATH)) {
    console.error("Missing data/seo-plan.json");
    process.exit(1);
  }
  return fs
    .readFileSync(PLAN_PATH, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

function savePlan(items) {
  fs.writeFileSync(
    PLAN_PATH,
    items.map((item) => JSON.stringify(item)).join("\n") + "\n",
    "utf8"
  );
}

function isPublished(item, asOf) {
  if (item.seoStatus === "indexed") return true;
  if (item.seoStatus === "vault" && item.releaseAt) {
    return asOf >= item.releaseAt;
  }
  return false;
}

const args = process.argv.slice(2);
const cmd = args[0] || "status";

if (cmd === "status") {
  const asOfIdx = args.indexOf("--as-of");
  const asOf = asOfIdx >= 0 && args[asOfIdx + 1] ? args[asOfIdx + 1] : getTodayIso();

  const items = loadPlan();
  const active = items.filter((a) => isPublished(a, asOf));
  const day1 = items.filter((a) => a.seoStatus === "indexed");
  const unlocked = items.filter(
    (a) => a.seoStatus === "vault" && a.releaseAt && asOf >= a.releaseAt
  );
  const pendingVault = items
    .filter((a) => a.seoStatus === "vault" && a.releaseAt && asOf < a.releaseAt)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id);

  console.log(`=== GOLFBALLBUDGET.COM ISR VAULT STATUS (as of ${asOf}) ===`);
  console.log(`Total planned articles:        ${items.length}`);
  console.log(
    `  Active & indexable now:      ${active.length} (${day1.length} Day-1 indexed + ${unlocked.length} unlocked from vault)`
  );
  console.log(`  Remaining in vault (noindex): ${pendingVault.length}`);
  console.log(
    `  Completed on disk:           ${items.filter((a) => a.status === "completed").length} / ${items.length}`
  );
  console.log(
    `  Flagship photo articles:     ${items.filter((a) => a.requiresImage).length} (all Day-1: ${items.every((a) => !a.requiresImage || a.seoStatus === "indexed")})`
  );

  const byClusterActive = new Map();
  for (const a of active) {
    byClusterActive.set(a.cluster, (byClusterActive.get(a.cluster) || 0) + 1);
  }
  console.log("\nActive articles by cluster:");
  for (const [cluster, count] of Array.from(byClusterActive.entries()).sort()) {
    console.log(`  ${cluster}: ${count}`);
  }

  if (pendingVault.length > 0) {
    const byMonth = new Map();
    for (const a of pendingVault) {
      const ym = a.releaseAt.slice(0, 7);
      byMonth.set(ym, (byMonth.get(ym) || 0) + 1);
    }
    console.log("\nUpcoming monthly vault drip schedule:");
    for (const [ym, count] of Array.from(byMonth.entries()).sort()) {
      console.log(`  ${ym}: +${count} articles`);
    }
    console.log("\nNext 10 scheduled releases:");
    for (const a of pendingVault.slice(0, 10)) {
      console.log(`  ${a.releaseAt} | [${a.type}] [${a.cluster}] /${a.slug}/`);
    }
  }
} else if (cmd === "release") {
  const countIdx = args.indexOf("--count");
  const count = countIdx >= 0 && args[countIdx + 1] ? Math.max(1, parseInt(args[countIdx + 1], 10)) : 5;
  const today = getTodayIso();

  const items = loadPlan();
  const pending = items
    .filter((a) => a.seoStatus === "vault" && a.releaseAt && today < a.releaseAt)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id);

  const promoted = pending.slice(0, count);
  const promotedSlugs = new Set(promoted.map((p) => p.slug));

  for (const item of items) {
    if (promotedSlugs.has(item.slug)) {
      item.seoStatus = "indexed";
      item.releaseAt = today;
      const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
      if (fs.existsSync(artPath)) {
        const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
        art.seoStatus = "indexed";
        art.releaseAt = today;
        art.publishedAt = today;
        art.updatedAt = today;
        fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
      }
    }
  }

  savePlan(items);
  console.log(`Manually promoted ${promoted.length} vault articles to indexed (${today}):`);
  for (const p of promoted) {
    console.log(`  + /${p.slug}/ (${p.title})`);
  }
} else {
  console.error("Unknown command. Use: status [--as-of YYYY-MM-DD] | release --count N");
  process.exit(1);
}
