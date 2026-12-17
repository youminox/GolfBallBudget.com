#!/usr/bin/env node
/**
 * Automated Photorealistic Image Pipeline (< 100 KB WebP) for GolfBallBudget.com
 * STRICT SAFETY LOCK:
 *  - HARD CAP: MAX_PROJECT_IMAGES = 20 across the entire project.
 *  - Refuses any non-transactional or requiresImage !== true item.
 *  - Calls Supabase Edge Function `golfballbudget-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 *  - Compresses via `sharp` strictly < 100 KB (< 102,400 bytes) at 16:9 aspect ratio (max 960x540).
 *  - Logs unique subject/action/setting/lighting/palette/cameraAngle in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug best-budget-golf-balls
 *   node scripts/generate-image.mjs --all-missing
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/golfballbudget-images";
const TOKEN = "gbb-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_PROJECT_IMAGES = 20; // HARD PROJECT CAP

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "low-angle 35mm editorial shot skimming closely across manicured green turf",
  "50mm shallow depth-of-field close-up highlighting crisp dimple geometry and morning dew",
  "three-quarter elevated documentary angle overlooking a sunlit fairway and bunker",
  "85mm tight macro frame emphasizing authentic cover texture, stitching, and soft bokeh",
  "40mm clean diagonal perspective across a wooden golf tee-box bench",
  "overhead-tilted studio flat-lay neatly arranging golf equipment on warm sandstone",
  "eye-level side profile shot along a sunlit Arizona desert golf course cart path",
  "wide-medium editorial framing balancing foreground golf gear against distant red mesas",
  "45-degree tabletop angle beside a clean golf bag and brass ball marker",
  "low three-quarter tracking angle capturing the edge of a tranquil course pond",
];

const LIGHTINGS = [
  "crisp golden-hour morning sunlight casting long soft shadows across dewy grass",
  "bright diffused overcast daylight with accurate true-to-life white balance",
  "warm late-afternoon Arizona desert sun rim-lighting golf gear and fairways",
  "soft north-facing pro-shop window light highlighting matte and gloss finishes",
  "clean midday shaded parkland light under tall oak trees with dappled highlights",
  "cool pastel dawn illumination over a mist-draped putting green",
  "warm amber sunset glow reflecting gently off a calm water hazard",
  "balanced neutral 5000K editorial studio softbox lighting on textured stone",
];

const SETTINGS = [
  "sunlit Scottsdale-style desert golf course fairway with soft-focus red sandstone mountains",
  "freshly mowed US parkland putting green beside a white pin flagstick",
  "sculpted warm cream sand bunker lip bordering lush sage-olive rough",
  "calm water hazard shoreline reflecting pale morning sky and fairway grass",
  "clean sunlit residential garage golf simulator bay with dark rubber flooring",
  "minimalist oak wood pro-shop fitting bench beside an open golf bag",
  "backyard practice lawn with neat turf hitting mat and fine mesh net",
  "wooden tee-box marker area surrounded by pine needles and crisp morning air",
  "paved stone patio beside a folding three-wheel push cart before tee time",
  "classic coastal links-style fescue mound under soft hazy sunshine",
];

const PALETTES = [
  "crisp ivory white, sage olive fairway green, warm terracotta sandstone, soft cream",
  "sunlit chartreuse grass, deep cactus green, matte charcoal black, bright optic yellow",
  "warm sand beige, brushed stainless steel, slate blue-teal water, pure white",
  "terracotta rust, dusty rose haze, muted linen, obsidian charcoal accent",
  "deep forest pine, vibrant matte orange accent, natural oak wood, clean alabaster",
  "cool misty slate, pale sky blue, brushed aluminum silver, crisp white dimples",
  "warm honey cedar, espresso leather brown, soft emerald turf, matte ivory",
  "pearl white, subtle neon lime accent, dark graphite carbon, sunlit tan",
  "champagne sand, muted olive drab, brushed brass, soft neutral stone",
  "classic navy blue trim, crisp snow white, lush meadow green, warm amber",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function loadPlan() {
  return fs
    .readFileSync(SEO_PLAN_PATH, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function pickUniqueCombo(item, usedList) {
  const usedSignatures = new Set(usedList.map((u) => u.signature));
  for (let offset = 0; offset < 400; offset++) {
    const aIdx = (item.id * 3 + offset) % CAMERA_ANGLES.length;
    const lIdx = (item.id * 5 + offset + 1) % LIGHTINGS.length;
    const sIdx = (item.id * 7 + offset + 2) % SETTINGS.length;
    const pIdx = (item.id * 11 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature)) {
      return {
        cameraAngle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
    }
  }
  throw new Error(`Unable to assign unique visual signature for ${item.slug}`);
}

async function compressUnder100KB(buffer, outPath) {
  let width = 960;
  let quality = 74;

  for (let attempt = 0; attempt < 16; attempt++) {
    const height = Math.round((width * 9) / 16);
    const out = await sharp(buffer)
      .resize({ width, height, fit: "cover", withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toBuffer();

    if (out.length < MAX_BYTES) {
      fs.writeFileSync(outPath, out);
      return { bytes: out.length, width, height, quality };
    }

    if (quality > 40) {
      quality -= 6;
    } else {
      width = Math.max(600, Math.round(width * 0.88));
      quality = Math.max(28, quality - 4);
    }
  }

  throw new Error(`Could not compress ${outPath} strictly under ${MAX_BYTES} bytes`);
}

async function generateForItem(item, usedList) {
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: ${item.slug} is not an eligible transactional requiresImage item.`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const size = fs.statSync(outPath).size;
    console.log(`SKIP (exists): ${item.slug}.webp (${(size / 1024).toFixed(1)} KB)`);
    return { skipped: true, bytes: size };
  }

  const currentCount = countExistingImages();
  if (currentCount >= MAX_PROJECT_IMAGES) {
    throw new Error(
      `HARD CAP REACHED: ${currentCount}/${MAX_PROJECT_IMAGES} images already exist on disk. Refusing API call for ${item.slug}.`
    );
  }

  const combo = pickUniqueCombo(item, usedList);
  const subject = item.uniqueVisualBrief || item.title;
  const action = "resting naturally in authentic ready-to-play US golf context, crisp realistic focus";
  const prompt = `${subject}. ${action}. Setting: ${combo.setting}. Camera angle: ${combo.cameraAngle}. Lighting: ${combo.lighting}. Color palette: ${combo.palette}.`;

  console.log(`Generating [${currentCount + 1}/${MAX_PROJECT_IMAGES}]: ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-gbb-token": TOKEN,
    },
    body: JSON.stringify({ slug: item.slug, prompt }),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.ok || !json.b64_json) {
    throw new Error(`Image API failed for ${item.slug} (HTTP ${res.status}): ${JSON.stringify(json)}`);
  }

  const rawBuf = Buffer.from(json.b64_json, "base64");
  const compressed = await compressUnder100KB(rawBuf, outPath);

  const entry = {
    slug: item.slug,
    model: "gpt-image-2.5-flare",
    quality: "low",
    output_format: "webp",
    subject,
    action,
    setting: combo.setting,
    lighting: combo.lighting,
    palette: combo.palette,
    cameraAngle: combo.cameraAngle,
    signature: combo.signature,
    bytes: compressed.bytes,
    width: compressed.width,
    height: compressed.height,
    webpQuality: compressed.quality,
    createdAt: new Date().toISOString(),
  };

  const nextUsed = usedList.filter((u) => u.slug !== item.slug);
  nextUsed.push(entry);
  usedList.length = 0;
  usedList.push(...nextUsed);
  saveUsedPrompts(usedList);

  console.log(
    `  OK -> ${item.slug}.webp (${(compressed.bytes / 1024).toFixed(1)} KB, ${compressed.width}x${compressed.height})`
  );
  return entry;
}

const args = process.argv.slice(2);
const plan = loadPlan();
const usedList = loadUsedPrompts();

const slugIdx = args.indexOf("--slug");
if (slugIdx >= 0 && args[slugIdx + 1]) {
  const slug = args[slugIdx + 1];
  const item = plan.find((p) => p.slug === slug);
  if (!item) {
    console.error(`Slug not found in data/seo-plan.json: ${slug}`);
    process.exit(1);
  }
  await generateForItem(item, usedList);
} else if (args.includes("--all-missing")) {
  const targets = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
  if (targets.length !== MAX_PROJECT_IMAGES) {
    console.error(`Expected exactly ${MAX_PROJECT_IMAGES} requiresImage items, got ${targets.length}`);
    process.exit(1);
  }
  for (const item of targets) {
    await generateForItem(item, usedList);
  }
  console.log(`IMAGE PIPELINE COMPLETE: ${countExistingImages()}/${MAX_PROJECT_IMAGES} .webp files on disk.`);
} else {
  console.log("Usage:");
  console.log("  node scripts/generate-image.mjs --slug <slug>");
  console.log("  node scripts/generate-image.mjs --all-missing");
}
