#!/usr/bin/env node
/**
 * Deep SEO & Anti-Cannibalization Audit for GolfBallBudget.com (data/seo-plan.json)
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const items = fs
  .readFileSync(PLAN_PATH, "utf8")
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l));

const errors = [];

const trans = items.filter((x) => x.type === "transactional");
const info = items.filter((x) => x.type === "informational");
const imgs = items.filter((x) => x.requiresImage === true);
const day1 = items.filter((x) => x.seoStatus === "indexed");
const vault = items.filter((x) => x.seoStatus === "vault");

if (items.length !== 230) errors.push(`Expected 230 total items, got ${items.length}`);
if (trans.length !== 130) errors.push(`Expected 130 transactional items, got ${trans.length}`);
if (info.length !== 100) errors.push(`Expected 100 informational items, got ${info.length}`);
if (imgs.length !== 20) errors.push(`Expected 20 requiresImage items, got ${imgs.length}`);
if (day1.length !== 46) errors.push(`Expected 46 Day-1 indexed items (20%), got ${day1.length}`);
if (vault.length !== 184) errors.push(`Expected 184 vault items (80%), got ${vault.length}`);

for (const im of imgs) {
  if (im.type !== "transactional") errors.push(`Non-transactional image item: ${im.slug}`);
  if (im.seoStatus !== "indexed") errors.push(`Vault image item (must be Day-1): ${im.slug}`);
  if (!im.uniqueVisualBrief || im.uniqueVisualBrief.split(/\s+/).length < 25) {
    errors.push(`Weak/missing uniqueVisualBrief on ${im.slug}`);
  }
}

for (const t of trans) {
  if (!Array.isArray(t.amazonBrandsModels) || t.amazonBrandsModels.length < 4) {
    errors.push(`Transactional item ${t.slug} has < 4 real amazonBrandsModels`);
  }
  for (const m of t.amazonBrandsModels || []) {
    if (/option\s*\d|generic model|budget model/i.test(m)) {
      errors.push(`Generic model placeholder detected in ${t.slug}: ${m}`);
    }
  }
}

const seenSlug = new Set();
const seenKw = new Set();
const seenTitle = new Set();
const seenDesc = new Set();
const bySlug = new Map(items.map((x) => [x.slug, x]));

for (const it of items) {
  if (seenSlug.has(it.slug)) errors.push(`Duplicate slug: ${it.slug}`);
  seenSlug.add(it.slug);

  const kwNorm = it.primaryKeyword.trim().toLowerCase();
  if (seenKw.has(kwNorm)) errors.push(`Duplicate primaryKeyword: ${kwNorm}`);
  seenKw.add(kwNorm);

  const tNorm = it.title.trim().toLowerCase();
  if (seenTitle.has(tNorm)) errors.push(`Duplicate title: ${it.title}`);
  seenTitle.add(tNorm);

  const dNorm = it.metaDescription.trim().toLowerCase();
  if (seenDesc.has(dNorm)) errors.push(`Duplicate metaDescription: ${it.slug}`);
  seenDesc.add(dNorm);

  if (/2024|2025|2026|2027/.test(it.slug)) {
    errors.push(`Non-evergreen year in slug: ${it.slug}`);
  }
  if (it.title.length > 66) {
    errors.push(`Title too long (${it.title.length} chars): ${it.slug} -> "${it.title}"`);
  }
  if (it.metaDescription.length < 118 || it.metaDescription.length > 162) {
    errors.push(`Meta description length (${it.metaDescription.length} chars) out of range: ${it.slug}`);
  }

  if (!Array.isArray(it.relatedClusterSlugs) || it.relatedClusterSlugs.length < 3) {
    errors.push(`Too few relatedClusterSlugs on ${it.slug}`);
  }
  for (const rel of it.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`Broken relatedClusterSlug ${rel} in ${it.slug}`);
    } else if (target.releaseAt > it.releaseAt) {
      errors.push(
        `FUTURE LINK VIOLATION: ${it.slug} (${it.releaseAt}) links to ${rel} (${target.releaseAt})`
      );
    }
  }
}

const day1ByCluster = new Map();
for (const d of day1) {
  day1ByCluster.set(d.cluster, (day1ByCluster.get(d.cluster) || 0) + 1);
}
for (const [c, cnt] of day1ByCluster.entries()) {
  if (cnt < 3) errors.push(`Cluster ${c} has < 3 active Day-1 items (${cnt})`);
}
if (day1ByCluster.size !== 8) {
  errors.push(`Expected 8 clusters active on Day 1, got ${day1ByCluster.size}`);
}

const vaultByDate = new Map();
const vaultByMonth = new Map();
for (const v of vault) {
  if (v.releaseAt <= "2026-12-17") {
    errors.push(`Vault item ${v.slug} has non-future releaseAt ${v.releaseAt}`);
  }
  if (!vaultByDate.has(v.releaseAt)) vaultByDate.set(v.releaseAt, []);
  vaultByDate.get(v.releaseAt).push(v);
  const ym = v.releaseAt.slice(0, 7);
  vaultByMonth.set(ym, (vaultByMonth.get(ym) || 0) + 1);
}
for (const [dt, list] of vaultByDate.entries()) {
  if (list.length > 2) errors.push(`Drip spike on ${dt}: ${list.length} items`);
  const clustersOnDay = new Set(list.map((x) => x.cluster));
  if (clustersOnDay.size !== list.length) {
    errors.push(`Same-cluster collision on ${dt}: ${list.map((x) => x.cluster).join(", ")}`);
  }
}

const STOP = new Set(["best", "for", "and", "the", "how", "to", "a", "of", "on", "in", "with", "golf", "ball", "balls", "guide", "dollars"]);
const tokenize = (s) =>
  new Set(
    s
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 2 && !STOP.has(w))
  );

for (let i = 0; i < items.length; i++) {
  const aSet = tokenize(items[i].primaryKeyword);
  if (aSet.size === 0) continue;
  for (let j = i + 1; j < items.length; j++) {
    if (items[i].type !== items[j].type) continue;
    const bSet = tokenize(items[j].primaryKeyword);
    let inter = 0;
    for (const tk of aSet) if (bSet.has(tk)) inter++;
    const union = aSet.size + bSet.size - inter;
    const jaccard = union > 0 ? inter / union : 0;
    if (jaccard >= 0.85) {
      errors.push(
        `High SERP overlap (${(jaccard * 100).toFixed(0)}%): "${items[i].primaryKeyword}" <-> "${items[j].primaryKeyword}"`
      );
    }
  }
}

if (errors.length > 0) {
  console.error(`SEO PLAN AUDIT FAILED (${errors.length} issues):`);
  for (const e of errors.slice(0, 50)) console.error("  - " + e);
  process.exit(1);
}

console.log("=== SEO PLAN AUDIT PASSED (0 ERRORS) ===");
console.log(`Total: ${items.length} (${trans.length} transactional, ${info.length} informational)`);
console.log(`Images: ${imgs.length} (all transactional & Day-1 indexed)`);
console.log(`Day-1 indexed: ${day1.length} | Vault: ${vault.length}`);
console.log(`Completed: ${items.filter((x) => x.status === "completed").length} / ${items.length}`);
console.log("Day-1 cluster distribution:", Object.fromEntries(Array.from(day1ByCluster.entries()).sort()));
console.log("Vault monthly distribution:", Object.fromEntries(Array.from(vaultByMonth.entries()).sort()));
