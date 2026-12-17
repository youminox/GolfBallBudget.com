export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  clusterType: string;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  priceRange: string;
}

/**
 * Builds an official Amazon Associates URL with store geolocation support:
 * - USA / Americas / Global EN (US): amazon.com?tag=charlielingan-20
 * - Spain / Europe (ES): amazon.es?tag=charlielingan-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(queryUS: string, queryES: string, region: AmazonStoreRegion): string {
  return buildAmazonUrl({ queryUS, queryES }, region);
}

/**
 * Detects visitor Amazon region from browser timezone and locale (viniloretro.com pattern).
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") return "US";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  CALLAWAY_SUPERSOFT: {
    id: "callaway-supersoft",
    badge: "Best Overall Soft Value",
    title: "Callaway Supersoft Golf Balls (1 Dozen — White & High-Vis Matte)",
    subtitle:
      "Ultra-low 38 compression HyperElastic SoftFast core with a hybrid paraloid cover that reduces driver side-spin while keeping green-side feel cushioned.",
    features: [
      "38 compression suited to 75–98 mph recreational swing speeds",
      "Available in glossy white, yellow, matte orange, matte green, and matte red",
      "Consistently cuts per-dozen spend by more than 50% vs. $55 tour urethane",
    ],
    clusterType: "budget-and-distance-golf-balls",
    queryUS: "Callaway Supersoft Golf Balls 1 dozen",
    queryES: "Callaway Supersoft bolas de golf docena",
    ctaLabel: "Check Callaway Supersoft on Amazon",
    priceRange: "$23–$26 / doz",
  },
  TAYLORMADE_DISTANCE_PLUS: {
    id: "taylormade-distance-plus",
    badge: "Best Under $22 Distance",
    title: "TaylorMade Distance+ Golf Balls (1 Dozen — Alignment Stamp)",
    subtitle:
      "77-compression REACT Speed Core paired with a 342 high-speed aerodynamic dimple pattern built for straight rollout and sub-$2/ball durability.",
    features: [
      "High-velocity 2-piece ionomer build resists cart-path scuffs across 36+ holes",
      "Built-in Plus (+) side alignment aid eliminates separate stencil marking",
      "One of the lowest cost-per-lost-ball major-brand options on Amazon",
    ],
    clusterType: "budget-and-distance-golf-balls",
    queryUS: "TaylorMade Distance Plus Golf Balls",
    queryES: "TaylorMade Distance Plus bolas golf",
    ctaLabel: "Check TaylorMade Distance+ on Amazon",
    priceRange: "$18–$21 / doz",
  },
  SRIXON_Q_STAR_TOUR: {
    id: "srixon-q-star-tour",
    badge: "Best Value Cast Urethane",
    title: "Srixon Q-Star Tour Golf Balls (3-Piece Urethane with Spin Skin)",
    subtitle:
      "72-compression tour-grade urethane ball engineered for moderate swing speeds (85–102 mph) who want Pro V1-style wedge check without paying $55.",
    features: [
      "0.5mm ultra-thin cast urethane cover with SeRM Spin Skin coating",
      "3-piece FastLayer core balances low driver spin with crisp partial-wedge bite",
      "Saves $15–$20 per dozen vs. flagship 4- and 5-piece tour balls",
    ],
    clusterType: "tour-and-urethane-golf-balls",
    queryUS: "Srixon Q-Star Tour Golf Balls",
    queryES: "Srixon Q-Star Tour bolas de golf",
    ctaLabel: "Check Srixon Q-Star Tour on Amazon",
    priceRange: "$33–$39 / doz",
  },
  TITLEIST_PRO_V1: {
    id: "titleist-pro-v1",
    badge: "Tour Benchmark",
    title: "Titleist Pro V1 Golf Balls (3-Piece Cast Urethane — 1 Dozen)",
    subtitle:
      "The gold-standard 87-compression penetrating-flight tour ball with spherically-tiled 388 tetrahedral dimples and industry-leading concentricity.",
    features: [
      "Cast thermoset urethane elastomer cover delivers elite Drop-and-Stop control",
      "High-gradient core lowers long-game driver spin while boosting ball speed",
      "Prior-generation and 5A Mint recycled options cut annual spend 35–45%",
    ],
    clusterType: "tour-and-urethane-golf-balls",
    queryUS: "Titleist Pro V1 Golf Balls 1 dozen",
    queryES: "Titleist Pro V1 bolas de golf docena",
    ctaLabel: "Check Titleist Pro V1 on Amazon",
    priceRange: "$54–$55 / doz",
  },
  TITLEIST_TRUFEEL: {
    id: "titleist-trufeel",
    badge: "Softest Titleist Value",
    title: "Titleist TruFeel Golf Balls (2-Piece TruTouch Core — 1 Dozen)",
    subtitle:
      "Titleist's softest low-compression ball pairing a thin TruFlex cover for predictable chip rollout with a crisp 376 tetrahedral dimple flight.",
    features: [
      "Tight Titleist manufacturing tolerances keep weight and balance consistent",
      "Low 60-class compression feels responsive off both driver and milled putters",
      "Offered in white, high-optic yellow, and matte red finishes",
    ],
    clusterType: "golf-ball-comparisons",
    queryUS: "Titleist TruFeel Golf Balls 1 dozen",
    queryES: "Titleist TruFeel bolas de golf",
    ctaLabel: "Check Titleist TruFeel on Amazon",
    priceRange: "$29–$31 / doz",
  },
  RECYCLED_5A_MINT: {
    id: "recycled-5a-mint",
    badge: "Lowest Cost Per Tour Ball",
    title: "LostGolfBalls 5A (AAAAA) Mint Recycled Tour Golf Balls (48-Pack Bucket)",
    subtitle:
      "Cleaned, non-refinished recycled tour balls retaining their original factory urethane cover and dimple geometry at a fraction of retail box pricing.",
    features: [
      "100% recycled (never stripped or repainted like refurbished balls)",
      "48-ball (4 dozen) bulk bucket lowers tour ball cost to ~$1.60–$2.40/ball",
      "Ideal for high-hazard desert, water, and autumn-leaf courses",
    ],
    clusterType: "golf-ball-budget-and-economics",
    queryUS: "LostGolfBalls 5A Mint Recycled Golf Balls bucket",
    queryES: "bolas de golf recicladas 5A mint cubo",
    ctaLabel: "Check 5A Mint Recycled Balls on Amazon",
    priceRange: "$65–$109 / 4 doz",
  },
  FOOTJOY_WEATHERSOF: {
    id: "footjoy-weathersof",
    badge: "Best Durability Per Dollar",
    title: "FootJoy WeatherSof Golf Glove (2-Pack — FiberSof + Cabretta Palm)",
    subtitle:
      "Amazon's #1 selling all-weather glove pairing breathable FiberSof synthetic back with genuine Cabretta leather reinforcement on high-wear palm and thumb zones.",
    features: [
      "2-pack rotation doubles total rounds played by letting moisture dry between holes",
      "PowerNet mesh across knuckles maintains cool flex in humid summer weather",
      "Available in Regular, Cadet, and Left/Right-hand sizing",
    ],
    clusterType: "golf-gloves-and-rangefinders",
    queryUS: "FootJoy WeatherSof Golf Glove 2 pack",
    queryES: "FootJoy WeatherSof guante golf",
    ctaLabel: "Check FootJoy WeatherSof on Amazon",
    priceRange: "$22–$26 / 2-pack",
  },
  CALLAWAY_300_PRO: {
    id: "callaway-300-pro",
    badge: "Best Mid-Range Slope Laser",
    title: "Callaway 300 Pro Slope Laser Golf Rangefinder (6x Magnification)",
    subtitle:
      "Pulse-vibration Pin Acquisition Technology (PAT) locks flags up to 300 yards away with an external USGA-legal slope toggle switch and magnetic cart case.",
    features: [
      "1,000-yard max range with ±1 yard accuracy and zero subscription fees",
      "External side slide disables slope instantly for USGA tournament play",
      "Includes crush-proof carry case with carabiner and CR2 lithium battery",
    ],
    clusterType: "golf-gloves-and-rangefinders",
    queryUS: "Callaway 300 Pro Slope Laser Golf Rangefinder",
    queryES: "Callaway 300 Pro telemetro laser golf",
    ctaLabel: "Check Callaway 300 Pro on Amazon",
    priceRange: "$179–$199",
  },
  PROWITHLIN_RETRIEVER: {
    id: "prowithlin-retriever",
    badge: "Fastest Payback Accessory",
    title: "Prowithlin 15ft / 18ft Telescopic Stainless Golf Ball Retriever",
    subtitle:
      "Spring-loaded automatic locking scoop collapses inside any standard golf bag pocket and reaches submerged pond hazards and desert brush safely.",
    features: [
      "Stainless steel shaft resists rust and flex even at full 18-foot extension",
      "Retrieving just 8 lost tour balls pays off the entire tool purchase",
      "Anti-twist locking head traps balls securely underwater without dropping",
    ],
    clusterType: "ball-care-and-loss-prevention",
    queryUS: "Prowithlin Telescopic Golf Ball Retriever 18ft",
    queryES: "recogebolas golf telescopico acero inoxidable",
    ctaLabel: "Check Telescopic Retrievers on Amazon",
    priceRange: "$22–$29",
  },
  GOSPORTS_HITTING_MAT: {
    id: "gosports-hitting-mat",
    badge: "Best Home Practice Mat",
    title: "GoSports Pro 5x4 ft Heavy-Duty Artificial Turf Golf Hitting Mat",
    subtitle:
      "15mm commercial-grade turf bonded to a shock-absorbing rubber base with 6 built-in rubber tee holders for backyard and garage full-swing practice.",
    features: [
      "Heavy-duty foam-rubber backing cushions wrists and elbows on concrete floors",
      "Full 5x4 ft stance pad lets both right- and left-handed golfers swing drivers",
      "Eliminates repeated $18 driving-range bucket costs inside 10 home sessions",
    ],
    clusterType: "golf-bags-mats-and-accessories",
    queryUS: "GoSports 5x4 Golf Practice Hitting Mat",
    queryES: "alfombrilla practica golf GoSports",
    ctaLabel: "Check GoSports Hitting Mat on Amazon",
    priceRange: "$119–$149",
  },
  CALLAWAY_FAIRWAY_14: {
    id: "callaway-fairway-14",
    badge: "Best Hybrid Stand/Cart Bag",
    title: "Callaway Fairway 14 Stand Bag (14-Way Lowrider Top)",
    subtitle:
      "Full-length 14-way club dividers prevent grip tangling while the rubberized Lowrider base locks squarely onto both push carts and riding carts.",
    features: [
      "10 organized pockets including insulated cooler sleeve and velour valuables pocket",
      "Alloy towel ring, quick-release dual straps, and ball-retriever pass-through",
      "Lightweight hybrid frame built for walkers who alternate with push carts",
    ],
    clusterType: "golf-bags-mats-and-accessories",
    queryUS: "Callaway Fairway 14 Golf Stand Bag",
    queryES: "Callaway Fairway 14 bolsa golf",
    ctaLabel: "Check Callaway Fairway 14 on Amazon",
    priceRange: "$249–$279",
  },
  VICE_PRO: {
    id: "vice-pro",
    badge: "Best DTC Tour Alternative",
    title: "Vice Pro Cast Urethane Golf Balls (3-Piece — 1 Dozen)",
    subtitle:
      "Direct-to-consumer 3-piece tour ball with extra-thin cast urethane cover, sharp 'Keep In Line' putting aid, and aggressive multi-dozen tier pricing.",
    features: [
      "Extra-thin cast urethane cover rivals $55 tour models on 40–100 yard wedges",
      "High-visibility neon lime, drip splatter, and classic white finishes",
      "Built-in elongated KIL putting alignment line speeds up green reads",
    ],
    clusterType: "golf-ball-physics-and-fitting",
    queryUS: "Vice Pro Golf Balls 1 dozen",
    queryES: "Vice Pro bolas de golf",
    ctaLabel: "Check Vice Pro on Amazon",
    priceRange: "$34–$39 / doz",
  },
};

export function getAmazonProductsForCluster(
  cluster: string,
  amazonProductFocus?: string
): AmazonProductRecommendation[] {
  const byCluster: Record<string, AmazonProductRecommendation[]> = {
    "budget-and-distance-golf-balls": [CATALOG.CALLAWAY_SUPERSOFT, CATALOG.TAYLORMADE_DISTANCE_PLUS],
    "tour-and-urethane-golf-balls": [CATALOG.SRIXON_Q_STAR_TOUR, CATALOG.TITLEIST_PRO_V1],
    "golf-ball-comparisons": [CATALOG.CALLAWAY_SUPERSOFT, CATALOG.TITLEIST_TRUFEEL],
    "golf-gloves-and-rangefinders": [CATALOG.CALLAWAY_300_PRO, CATALOG.FOOTJOY_WEATHERSOF],
    "golf-bags-mats-and-accessories": [CATALOG.GOSPORTS_HITTING_MAT, CATALOG.CALLAWAY_FAIRWAY_14],
    "golf-ball-budget-and-economics": [CATALOG.RECYCLED_5A_MINT, CATALOG.TAYLORMADE_DISTANCE_PLUS],
    "golf-ball-physics-and-fitting": [CATALOG.VICE_PRO, CATALOG.SRIXON_Q_STAR_TOUR],
    "ball-care-and-loss-prevention": [CATALOG.PROWITHLIN_RETRIEVER, CATALOG.CALLAWAY_SUPERSOFT],
  };

  const base = byCluster[cluster] || [CATALOG.CALLAWAY_SUPERSOFT, CATALOG.SRIXON_Q_STAR_TOUR];
  if (amazonProductFocus && /glove/i.test(amazonProductFocus)) {
    return [CATALOG.FOOTJOY_WEATHERSOF, CATALOG.CALLAWAY_300_PRO];
  }
  if (amazonProductFocus && /retriever|uv|flashlight|lost/i.test(amazonProductFocus)) {
    return [CATALOG.PROWITHLIN_RETRIEVER, CATALOG.RECYCLED_5A_MINT];
  }
  if (amazonProductFocus && /bag|cart|clicgear|caddytek/i.test(amazonProductFocus)) {
    return [CATALOG.CALLAWAY_FAIRWAY_14, CATALOG.GOSPORTS_HITTING_MAT];
  }
  return base;
}
