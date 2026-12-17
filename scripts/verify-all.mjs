#!/usr/bin/env node
/**
 * Strict SEO, Word-Count, Brand/Model, Image Cap & Progressive Interlinking Verifier
 * Usage:
 *   node scripts/verify-all.mjs --batch-only
 *   node scripts/verify-all.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");

const BANNED_CLICHES = [
  "in today's fast-paced world",
  "delve into",
  "whether you're a seasoned pro or a beginner",
  "in conclusion",
  "look no further",
  "game-changer",
];

function countWords(str) {
  if (!str || typeof str !== "string") return 0;
  return str
    .replace(/[^\w\s'-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function computeArticleWordCount(art) {
  let words = 0;
  words += countWords(art.title);
  words += countWords(art.directAnswer);
  if (art.comparisonTable) {
    words += countWords(art.comparisonTable.caption);
    for (const h of art.comparisonTable.headers || []) words += countWords(h);
    for (const row of art.comparisonTable.rows || []) {
      for (const cell of row) words += countWords(cell);
    }
  }
  for (const s of art.sections || []) {
    words += countWords(s.heading);
    for (const p of s.paragraphs || []) words += countWords(p);
    for (const b of s.bullets || []) words += countWords(b);
    words += countWords(s.proTip);
    words += countWords(s.subheading);
    for (const sp of s.subParagraphs || []) words += countWords(sp);
  }
  for (const pr of art.products || []) {
    words += countWords(pr.name);
    words += countWords(pr.bestFor);
    for (const ks of pr.keySpecs || []) words += countWords(ks);
    words += countWords(pr.analysis);
    for (const x of pr.pros || []) words += countWords(x);
    for (const x of pr.cons || []) words += countWords(x);
  }
  if (art.buyersGuide) {
    words += countWords(art.buyersGuide.heading);
    for (const p of art.buyersGuide.paragraphs || []) words += countWords(p);
    for (const c of art.buyersGuide.checklist || []) words += countWords(c);
  }
  for (const f of art.faqs || []) {
    words += countWords(f.question);
    words += countWords(f.answer);
  }
  return words;
}

const batchOnly = process.argv.includes("--batch-only");
const plan = fs
  .readFileSync(PLAN_PATH, "utf8")
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l));
const planBySlug = new Map(plan.map((p) => [p.slug, p]));

fs.mkdirSync(ARTICLES_DIR, { recursive: true });
const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort();
const errors = [];
let transCount = 0;
let infoCount = 0;
let minInfoWords = Infinity;
let minTransWords = Infinity;
let maxInfoWords = 0;
let maxTransWords = 0;
let verifiedPhotoCount = 0;

for (const file of files) {
  const fullPath = path.join(ARTICLES_DIR, file);
  let art;
  try {
    art = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  } catch (err) {
    errors.push(`Invalid JSON in ${file}: ${err.message}`);
    continue;
  }

  const p = planBySlug.get(art.slug);
  if (!p) {
    errors.push(`Article slug not in seo-plan.json: ${art.slug}`);
    continue;
  }
  if (`${art.slug}.json` !== file) {
    errors.push(`Filename mismatch: ${file} vs slug ${art.slug}`);
  }

  const actualWords = computeArticleWordCount(art);
  if (art.type === "transactional") {
    transCount++;
    minTransWords = Math.min(minTransWords, actualWords);
    maxTransWords = Math.max(maxTransWords, actualWords);
    if (actualWords < 1100) {
      errors.push(`UNDER FLOOR transactional (${actualWords} < 1100): ${art.slug}`);
    }
    if (!Array.isArray(art.products) || art.products.length < 4) {
      errors.push(`Transactional ${art.slug} has < 4 real product reviews`);
    }
    if (!art.comparisonTable || (art.comparisonTable.rows || []).length < 4) {
      errors.push(`Transactional ${art.slug} missing 4+ row comparison table`);
    }
    if (!art.buyersGuide || !art.buyersGuide.paragraphs?.length) {
      errors.push(`Transactional ${art.slug} missing buyersGuide`);
    }
  } else {
    infoCount++;
    minInfoWords = Math.min(minInfoWords, actualWords);
    maxInfoWords = Math.max(maxInfoWords, actualWords);
    if (actualWords < 850) {
      errors.push(`UNDER FLOOR informational (${actualWords} < 850): ${art.slug}`);
    }
    if (art.heroImage || art.requiresImage) {
      errors.push(`FORBIDDEN IMAGE on informational article: ${art.slug}`);
    }
  }

  if (art.publishedAt !== p.releaseAt || art.updatedAt !== p.releaseAt || art.releaseAt !== p.releaseAt) {
    errors.push(`Date mismatch vs plan releaseAt (${p.releaseAt}) on ${art.slug}`);
  }
  if (art.seoStatus !== p.seoStatus) {
    errors.push(`seoStatus mismatch on ${art.slug}: got ${art.seoStatus}, expected ${p.seoStatus}`);
  }
  if ((art.faqs || []).length < 3) {
    errors.push(`Fewer than 3 FAQs on ${art.slug}`);
  }

  for (const rel of art.relatedSlugs || []) {
    const target = planBySlug.get(rel);
    if (!target) {
      errors.push(`Broken relatedSlug ${rel} in ${art.slug}`);
    } else if (target.releaseAt > p.releaseAt) {
      errors.push(`Future noindex link ${art.slug} (${p.releaseAt}) -> ${rel} (${target.releaseAt})`);
    }
  }

  const lower = JSON.stringify(art).toLowerCase();
  for (const cliche of BANNED_CLICHES) {
    if (lower.includes(cliche)) {
      errors.push(`Banned AI cliche "${cliche}" found in ${art.slug}`);
    }
  }

  if (p.requiresImage) {
    const expectedImg = `/images/articles/${p.slug}.webp`;
    if (art.heroImage !== expectedImg) {
      errors.push(`Missing heroImage path on ${p.slug} (expected ${expectedImg})`);
    } else {
      const diskPath = path.join(IMAGES_DIR, `${p.slug}.webp`);
      if (!fs.existsSync(diskPath)) {
        errors.push(`Missing image file on disk: ${diskPath}`);
      } else {
        const bytes = fs.statSync(diskPath).size;
        if (bytes >= 100 * 1024) {
          errors.push(`IMAGE OVER 100 KB: ${p.slug}.webp is ${(bytes / 1024).toFixed(1)} KB`);
        } else {
          verifiedPhotoCount++;
        }
      }
    }
  } else if (art.heroImage) {
    errors.push(`Non-image article ${art.slug} must have heroImage: null`);
  }
}

const diskImages = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];
if (diskImages.length > 20) {
  errors.push(`HARD IMAGE CAP EXCEEDED: ${diskImages.length} .webp files on disk (max 20)`);
}

if (!batchOnly) {
  if (files.length !== 230) errors.push(`Expected 230 articles on disk, got ${files.length}`);
  if (transCount !== 130) errors.push(`Expected 130 transactional articles, got ${transCount}`);
  if (infoCount !== 100) errors.push(`Expected 100 informational articles, got ${infoCount}`);
  if (diskImages.length !== 20) errors.push(`Expected 20 .webp images on disk, got ${diskImages.length}`);
  if (fs.existsSync(USED_PROMPTS_PATH)) {
    const used = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    if (used.length !== 20) errors.push(`Expected 20 entries in used-image-prompts.json, got ${used.length}`);
  } else {
    errors.push(`Missing data/used-image-prompts.json`);
  }
}

if (errors.length > 0) {
  console.error(`VERIFY FAILED (${errors.length} issues across ${files.length} files):`);
  for (const e of errors.slice(0, 60)) console.error("  - " + e);
  process.exit(1);
}

console.log(`=== VERIFY PASSED (${batchOnly ? "BATCH" : "FULL 230/230"}) ===`);
console.log(`Articles verified: ${files.length} (${transCount} transactional, ${infoCount} informational)`);
if (transCount > 0) console.log(`Transactional words: min=${minTransWords}, max=${maxTransWords}`);
if (infoCount > 0) console.log(`Informational words: min=${minInfoWords}, max=${maxInfoWords}`);
console.log(`Verified <100KB .webp photos: ${verifiedPhotoCount} (disk total: ${diskImages.length}/20)`);
