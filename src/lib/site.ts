export const SITE_DOMAIN = "GolfBallBudget.com";
export const SITE_NAME = "GolfBallBudget";
export const SITE_URL = "https://golfballbudget.com";
export const SITE_TAGLINE = "Golf Ball Spend Calculator, Matcher & Real Amazon Gear Reviews";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE = "2026-12-17";
export const CARDS_PER_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
} as const;

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  description: string;
  eyebrow: string;
  accent: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "budget-and-distance-golf-balls",
    name: "Budget, Soft-Feel & Distance Golf Balls",
    shortName: "Budget & Distance",
    eyebrow: "2-Piece & Value Tier",
    accent: "#5F733A",
    description:
      "Data-driven buying guides and individual model reviews covering sub-$20 and sub-$30 dozens, 5A Mint recycled buckets, bulk packs, and low-compression balls for beginners, seniors, slow swing speeds, and slicers.",
  },
  {
    id: "tour-and-urethane-golf-balls",
    name: "Tour Urethane, DTC Value & Brand Lineups",
    shortName: "Tour & Urethane",
    eyebrow: "Multi-Layer & Spin Tier",
    accent: "#18181B",
    description:
      "Full brand lineup breakdowns (Titleist, Callaway, TaylorMade, Bridgestone, Srixon, Vice), affordable cast-urethane alternatives to $55 tour boxes, and deep reviews of greenside-spin and wind-piercing models.",
  },
  {
    id: "golf-ball-comparisons",
    name: "Head-to-Head Golf Ball Showdowns (VS)",
    shortName: "Ball vs. Ball",
    eyebrow: "Direct Model Comparisons",
    accent: "#D4846A",
    description:
      "Parameter-by-parameter comparisons pitting two popular Amazon golf balls directly against each other on compression, cover chemistry, driver vs. wedge spin, scuff durability, and annual cost per dozen.",
  },
  {
    id: "golf-gloves-and-rangefinders",
    name: "Golf Gloves, Laser Rangefinders & GPS",
    shortName: "Gloves & Rangefinders",
    eyebrow: "Grip & Yardage Gear",
    accent: "#5E7E8C",
    description:
      "Value-focused Amazon comparisons and sizing guides for Cabretta leather and all-weather multi-pack gloves, rain/winter pairs, slope laser rangefinders under $100–$200, and clip-on GPS units.",
  },
  {
    id: "golf-bags-mats-and-accessories",
    name: "Golf Bags, Push Carts, Mats & Retrievers",
    shortName: "Bags, Mats & Gear",
    eyebrow: "Course & Practice Savings",
    accent: "#8D9E4F",
    description:
      "Hands-on comparisons of stand bags, 14-way cart bags, folding push carts, joint-safe garage hitting mats, backyard nets, indoor putting mats, UV ball-finder flashlights, and telescopic ball retrievers.",
  },
  {
    id: "golf-ball-budget-and-economics",
    name: "Golf Ball Cost, Recycled Grades & Smart Buying",
    shortName: "Ball Economics",
    eyebrow: "Budget Strategy",
    accent: "#B46A4E",
    description:
      "Cost-per-round economics, annual US spend by handicap, recycled 5A Mint vs. refinished ball science, prior-generation tour pricing cycles, and knowing exactly when to upgrade to cast urethane.",
  },
  {
    id: "golf-ball-physics-and-fitting",
    name: "Compression, Cover Physics & Swing-Speed Fitting",
    shortName: "Physics & Fitting",
    eyebrow: "Technical Engineering",
    accent: "#47626E",
    description:
      "Compression charts matched to driver swing speed, cast thermoset urethane vs. ionomer covers, dimple aerodynamics, matte vs. gloss friction, cold-weather carry loss, and USGA rollback rules.",
  },
  {
    id: "ball-care-and-loss-prevention",
    name: "Ball Care, USGA Rules & Anti-Loss Strategy",
    shortName: "Care & Loss Prevention",
    eyebrow: "Keep More Balls in Play",
    accent: "#4E612F",
    description:
      "Epsom salt balance testing, pond-water absorption data, scuff retirement thresholds, USGA lost-ball and penalty-area rules, plus tee-box dispersion strategy to cut lost balls per round in half.",
  },
];

export const CLUSTER_MAP = new Map<string, ClusterMeta>(CLUSTERS.map((c) => [c.id, c]));

export function getClusterMeta(id: string): ClusterMeta | undefined {
  return CLUSTER_MAP.get(id);
}
