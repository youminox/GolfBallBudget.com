#!/usr/bin/env node
/**
 * Syncs wordCount inside each generated article JSON and marks matching entries
 * as status: "completed" in data/seo-plan.json.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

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

const plan = fs
  .readFileSync(PLAN_PATH, "utf8")
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l));

let completed = 0;
for (const item of plan) {
  const filePath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (fs.existsSync(filePath)) {
    const art = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const wc = computeArticleWordCount(art);
    art.wordCount = wc;
    art.readTimeMinutes = Math.max(4, Math.round(wc / 220));
    fs.writeFileSync(filePath, JSON.stringify(art, null, 2) + "\n", "utf8");
    const floor = item.type === "transactional" ? 1100 : 850;
    if (wc >= floor) {
      item.status = "completed";
      completed++;
    }
  }
}

fs.writeFileSync(PLAN_PATH, plan.map((i) => JSON.stringify(i)).join("\n") + "\n", "utf8");
console.log(`Marked ${completed} / ${plan.length} articles as completed in data/seo-plan.json.`);
