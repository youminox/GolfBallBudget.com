"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import AmazonButton from "./AmazonButton";

interface GolfBallSpec {
  id: string;
  brand: string;
  model: string;
  pricePerDozen: number;
  budgetTier: "under-22" | "22-32" | "33-42" | "45-plus";
  compression: number;
  layers: number;
  cover: "urethane" | "ionomer";
  coverLabel: string;
  feel: string;
  swingSpeeds: ("under-85" | "85-95" | "95-105" | "105-plus")[];
  goals: ("anti-slice" | "distance" | "soft-feel" | "wedge-spin")[];
  driverSpin: "Very Low" | "Low" | "Mid-Low" | "Mid";
  wedgeSpin: "Mid" | "Mid-High" | "High" | "Tour Max";
  highlight: string;
  reviewSlug?: string;
  queryUS: string;
  queryES: string;
}

const BALL_DATABASE: GolfBallSpec[] = [
  {
    id: "noodle-long-soft",
    brand: "Noodle",
    model: "Long & Soft",
    pricePerDozen: 16,
    budgetTier: "under-22",
    compression: 34,
    layers: 2,
    cover: "ionomer",
    coverLabel: "Iothane (Ionomer)",
    feel: "Ultra-Soft",
    swingSpeeds: ["under-85", "85-95"],
    goals: ["soft-feel", "anti-slice"],
    driverSpin: "Very Low",
    wedgeSpin: "Mid",
    highlight: "Lowest price per soft 2-piece ball; ideal for beginners losing 3+ balls/round.",
    queryUS: "Noodle Long and Soft Golf Balls 15 pack",
    queryES: "Noodle Long and Soft bolas golf",
  },
  {
    id: "taylormade-distance-plus",
    brand: "TaylorMade",
    model: "Distance+",
    pricePerDozen: 20,
    budgetTier: "under-22",
    compression: 77,
    layers: 2,
    cover: "ionomer",
    coverLabel: "Ionomer",
    feel: "Mid-Firm",
    swingSpeeds: ["85-95", "95-105"],
    goals: ["distance", "anti-slice"],
    driverSpin: "Low",
    wedgeSpin: "Mid",
    highlight: "Fast REACT core with built-in Plus (+) alignment stamp under $1.70/ball.",
    queryUS: "TaylorMade Distance Plus Golf Balls",
    queryES: "TaylorMade Distance Plus bolas golf",
  },
  {
    id: "callaway-warbird",
    brand: "Callaway",
    model: "Warbird",
    pricePerDozen: 20,
    budgetTier: "under-22",
    compression: 88,
    layers: 2,
    cover: "ionomer",
    coverLabel: "Ionomer",
    feel: "Firm",
    swingSpeeds: ["95-105", "105-plus"],
    goals: ["distance"],
    driverSpin: "Very Low",
    wedgeSpin: "Mid",
    highlight: "Maximum fairway rollout and tough cover that shrugs off desert rocks.",
    queryUS: "Callaway Warbird Golf Balls 1 dozen",
    queryES: "Callaway Warbird bolas golf",
  },
  {
    id: "callaway-supersoft",
    brand: "Callaway",
    model: "Supersoft",
    pricePerDozen: 25,
    budgetTier: "22-32",
    compression: 38,
    layers: 2,
    cover: "ionomer",
    coverLabel: "Hybrid Ionomer",
    feel: "Ultra-Soft",
    swingSpeeds: ["under-85", "85-95"],
    goals: ["soft-feel", "anti-slice", "distance"],
    driverSpin: "Very Low",
    wedgeSpin: "Mid",
    highlight: "Amazon's soft-feel king: straight flight, 38 compression, huge matte color range.",
    reviewSlug: "best-budget-golf-balls",
    queryUS: "Callaway Supersoft Golf Balls 1 dozen",
    queryES: "Callaway Supersoft bolas golf",
  },
  {
    id: "srixon-soft-feel",
    brand: "Srixon",
    model: "Soft Feel",
    pricePerDozen: 23,
    budgetTier: "22-32",
    compression: 60,
    layers: 2,
    cover: "ionomer",
    coverLabel: "Soft Ionomer",
    feel: "Soft",
    swingSpeeds: ["under-85", "85-95", "95-105"],
    goals: ["soft-feel", "distance", "anti-slice"],
    driverSpin: "Low",
    wedgeSpin: "Mid",
    highlight: "Crisper green-side launch than ultra-soft 38-compression balls with 338 speed dimples.",
    reviewSlug: "best-budget-golf-balls",
    queryUS: "Srixon Soft Feel Golf Balls",
    queryES: "Srixon Soft Feel bolas golf",
  },
  {
    id: "bridgestone-e6",
    brand: "Bridgestone",
    model: "e6",
    pricePerDozen: 24,
    budgetTier: "22-32",
    compression: 46,
    layers: 2,
    cover: "ionomer",
    coverLabel: "Seamless Ionomer",
    feel: "Soft",
    swingSpeeds: ["under-85", "85-95"],
    goals: ["anti-slice", "soft-feel"],
    driverSpin: "Very Low",
    wedgeSpin: "Mid",
    highlight: "Perennial senior and moderate-speed favorite engineered to tame hook/slice curvature.",
    queryUS: "Bridgestone e6 Golf Balls",
    queryES: "Bridgestone e6 bolas golf",
  },
  {
    id: "wilson-duo-soft",
    brand: "Wilson",
    model: "Duo Soft",
    pricePerDozen: 23,
    budgetTier: "22-32",
    compression: 40,
    layers: 2,
    cover: "ionomer",
    coverLabel: "Surlyn",
    feel: "Ultra-Soft",
    swingSpeeds: ["under-85", "85-95"],
    goals: ["soft-feel", "anti-slice"],
    driverSpin: "Very Low",
    wedgeSpin: "Mid",
    highlight: "Among the softest cores in golf; great in cold spring/fall rounds under 55°F.",
    queryUS: "Wilson Duo Soft Golf Balls",
    queryES: "Wilson Duo Soft bolas golf",
  },
  {
    id: "taylormade-speedsoft",
    brand: "TaylorMade",
    model: "SpeedSoft / Ink",
    pricePerDozen: 25,
    budgetTier: "22-32",
    compression: 50,
    layers: 2,
    cover: "ionomer",
    coverLabel: "Ionomer",
    feel: "Soft",
    swingSpeeds: ["under-85", "85-95"],
    goals: ["soft-feel", "anti-slice"],
    driverSpin: "Low",
    wedgeSpin: "Mid",
    highlight: "PWRCORE softness with eye-catching paint-splatter Ink options for tracking in rough.",
    queryUS: "TaylorMade SpeedSoft Golf Balls",
    queryES: "TaylorMade SpeedSoft bolas golf",
  },
  {
    id: "titleist-trufeel",
    brand: "Titleist",
    model: "TruFeel",
    pricePerDozen: 30,
    budgetTier: "22-32",
    compression: 60,
    layers: 2,
    cover: "ionomer",
    coverLabel: "TruFlex Ionomer",
    feel: "Soft",
    swingSpeeds: ["under-85", "85-95"],
    goals: ["soft-feel", "anti-slice"],
    driverSpin: "Low",
    wedgeSpin: "Mid-High",
    highlight: "Best-in-class Titleist quality control in a soft, forgiving sub-$30 box.",
    reviewSlug: "callaway-supersoft-vs-titleist-trufeel",
    queryUS: "Titleist TruFeel Golf Balls",
    queryES: "Titleist TruFeel bolas golf",
  },
  {
    id: "titleist-velocity",
    brand: "Titleist",
    model: "Velocity",
    pricePerDozen: 30,
    budgetTier: "22-32",
    compression: 85,
    layers: 2,
    cover: "ionomer",
    coverLabel: "NaZ+ Ionomer",
    feel: "Firm",
    swingSpeeds: ["95-105", "105-plus"],
    goals: ["distance"],
    driverSpin: "Very Low",
    wedgeSpin: "Mid",
    highlight: "High-launch 350 octahedral dimple pattern built strictly for peak carry distance.",
    queryUS: "Titleist Velocity Golf Balls",
    queryES: "Titleist Velocity bolas golf",
  },
  {
    id: "kirkland-signature-v3",
    brand: "Kirkland",
    model: "Signature V3",
    pricePerDozen: 19,
    budgetTier: "under-22",
    compression: 86,
    layers: 3,
    cover: "urethane",
    coverLabel: "Cast Urethane",
    feel: "Mid-Firm",
    swingSpeeds: ["95-105", "105-plus"],
    goals: ["wedge-spin"],
    driverSpin: "Mid",
    wedgeSpin: "High",
    highlight: "Unmatched urethane-per-dollar disruptor; spins high off wedges (and slightly high off driver).",
    reviewSlug: "pro-v1-vs-kirkland-signature-golf-balls",
    queryUS: "Kirkland Signature Performance Plus Golf Balls",
    queryES: "Kirkland Signature bolas golf uretano",
  },
  {
    id: "srixon-q-star-tour",
    brand: "Srixon",
    model: "Q-Star Tour",
    pricePerDozen: 35,
    budgetTier: "33-42",
    compression: 72,
    layers: 3,
    cover: "urethane",
    coverLabel: "Cast Urethane",
    feel: "Soft-Mid",
    swingSpeeds: ["85-95", "95-105"],
    goals: ["wedge-spin", "soft-feel"],
    driverSpin: "Mid-Low",
    wedgeSpin: "High",
    highlight: "Best moderate-speed urethane value: true SeRM Spin Skin check for $20 less than Pro V1.",
    reviewSlug: "srixon-q-star-tour-vs-taylormade-tour-response",
    queryUS: "Srixon Q-Star Tour Golf Balls",
    queryES: "Srixon Q-Star Tour bolas golf",
  },
  {
    id: "vice-pro",
    brand: "Vice",
    model: "Pro",
    pricePerDozen: 36,
    budgetTier: "33-42",
    compression: 85,
    layers: 3,
    cover: "urethane",
    coverLabel: "Cast Urethane",
    feel: "Mid",
    swingSpeeds: ["95-105", "105-plus"],
    goals: ["wedge-spin", "distance"],
    driverSpin: "Mid-Low",
    wedgeSpin: "High",
    highlight: "Flagship DTC tour ball closely mirroring Pro V1 ball speed and wedge check.",
    queryUS: "Vice Pro Golf Balls 1 dozen",
    queryES: "Vice Pro bolas golf",
  },
  {
    id: "bridgestone-e12-contact",
    brand: "Bridgestone",
    model: "e12 Contact",
    pricePerDozen: 35,
    budgetTier: "33-42",
    compression: 55,
    layers: 3,
    cover: "ionomer",
    coverLabel: "Flexativ Ionomer",
    feel: "Soft-Mid",
    swingSpeeds: ["85-95", "95-105"],
    goals: ["anti-slice", "distance"],
    driverSpin: "Low",
    wedgeSpin: "Mid-High",
    highlight: "Contact Force dimples expand clubface contact 46% for noticeably straighter drives.",
    queryUS: "Bridgestone e12 Contact Golf Balls",
    queryES: "Bridgestone e12 Contact bolas golf",
  },
  {
    id: "taylormade-tour-response",
    brand: "TaylorMade",
    model: "Tour Response",
    pricePerDozen: 42,
    budgetTier: "33-42",
    compression: 70,
    layers: 3,
    cover: "urethane",
    coverLabel: "Cast Urethane",
    feel: "Soft-Mid",
    swingSpeeds: ["85-95", "95-105"],
    goals: ["wedge-spin", "soft-feel"],
    driverSpin: "Mid-Low",
    wedgeSpin: "High",
    highlight: "Tour-flight dimples + 360° ClearPath Stripe option for effortless putting alignment.",
    reviewSlug: "srixon-q-star-tour-vs-taylormade-tour-response",
    queryUS: "TaylorMade Tour Response Golf Balls",
    queryES: "TaylorMade Tour Response bolas golf",
  },
  {
    id: "titleist-tour-soft",
    brand: "Titleist",
    model: "Tour Soft",
    pricePerDozen: 40,
    budgetTier: "33-42",
    compression: 68,
    layers: 2,
    cover: "ionomer",
    coverLabel: "Fusablend",
    feel: "Soft",
    swingSpeeds: ["85-95", "95-105"],
    goals: ["soft-feel", "distance"],
    driverSpin: "Low",
    wedgeSpin: "Mid-High",
    highlight: "Large-core Titleist bridge between TruFeel and Pro V1 with a remarkably crisp putt sound.",
    queryUS: "Titleist Tour Soft Golf Balls",
    queryES: "Titleist Tour Soft bolas golf",
  },
  {
    id: "titleist-pro-v1",
    brand: "Titleist",
    model: "Pro V1",
    pricePerDozen: 55,
    budgetTier: "45-plus",
    compression: 87,
    layers: 3,
    cover: "urethane",
    coverLabel: "Cast Urethane",
    feel: "Mid-Firm",
    swingSpeeds: ["95-105", "105-plus"],
    goals: ["wedge-spin", "distance"],
    driverSpin: "Mid-Low",
    wedgeSpin: "Tour Max",
    highlight: "The #1 tour benchmark for penetrating flight, concentricity, and drop-and-stop spin.",
    reviewSlug: "pro-v1-vs-kirkland-signature-golf-balls",
    queryUS: "Titleist Pro V1 Golf Balls 1 dozen",
    queryES: "Titleist Pro V1 bolas golf",
  },
  {
    id: "callaway-chrome-tour",
    brand: "Callaway",
    model: "Chrome Tour",
    pricePerDozen: 55,
    budgetTier: "45-plus",
    compression: 88,
    layers: 4,
    cover: "urethane",
    coverLabel: "Cast Urethane",
    feel: "Mid",
    swingSpeeds: ["95-105", "105-plus"],
    goals: ["wedge-spin", "distance"],
    driverSpin: "Mid-Low",
    wedgeSpin: "Tour Max",
    highlight: "4-piece Hyper Fast Soft Core with Seamless Tour Aero and Triple Track alignment option.",
    queryUS: "Callaway Chrome Tour Golf Balls",
    queryES: "Callaway Chrome Tour bolas golf",
  },
  {
    id: "taylormade-tp5",
    brand: "TaylorMade",
    model: "TP5",
    pricePerDozen: 55,
    budgetTier: "45-plus",
    compression: 85,
    layers: 5,
    cover: "urethane",
    coverLabel: "Cast Urethane",
    feel: "Soft-Mid",
    swingSpeeds: ["95-105", "105-plus"],
    goals: ["wedge-spin", "soft-feel"],
    driverSpin: "Mid-Low",
    wedgeSpin: "Tour Max",
    highlight: "Only 5-layer soft tour ball on the market; steep speed separation from driver to wedge.",
    queryUS: "TaylorMade TP5 Golf Balls",
    queryES: "TaylorMade TP5 bolas golf",
  },
  {
    id: "bridgestone-tour-b-rx",
    brand: "Bridgestone",
    model: "Tour B RX",
    pricePerDozen: 50,
    budgetTier: "45-plus",
    compression: 73,
    layers: 3,
    cover: "urethane",
    coverLabel: "REACTIV iQ Urethane",
    feel: "Soft-Mid",
    swingSpeeds: ["85-95", "95-105"],
    goals: ["distance", "wedge-spin"],
    driverSpin: "Low",
    wedgeSpin: "High",
    highlight: "Engineered specifically for sub-105 mph swing speeds demanding tour-level urethane spin.",
    queryUS: "Bridgestone Tour B RX Golf Balls",
    queryES: "Bridgestone Tour B RX bolas golf",
  },
];

export default function GolfBallMatcherComparator() {
  const [budget, setBudget] = useState<string>("all");
  const [speed, setSpeed] = useState<string>("85-95");
  const [cover, setCover] = useState<string>("all");
  const [goal, setGoal] = useState<string>("all");

  const matches = useMemo(() => {
    const filtered = BALL_DATABASE.filter((b) => {
      if (budget !== "all" && b.budgetTier !== budget) return false;
      if (speed !== "all" && !b.swingSpeeds.includes(speed as GolfBallSpec["swingSpeeds"][number])) return false;
      if (cover !== "all" && b.cover !== cover) return false;
      if (goal !== "all" && !b.goals.includes(goal as GolfBallSpec["goals"][number])) return false;
      return true;
    });
    return filtered.length > 0 ? filtered.slice(0, 6) : BALL_DATABASE.slice(0, 4);
  }, [budget, speed, cover, goal]);

  const noExactMatch = useMemo(() => {
    return (
      BALL_DATABASE.filter((b) => {
        if (budget !== "all" && b.budgetTier !== budget) return false;
        if (speed !== "all" && !b.swingSpeeds.includes(speed as GolfBallSpec["swingSpeeds"][number])) return false;
        if (cover !== "all" && b.cover !== cover) return false;
        if (goal !== "all" && !b.goals.includes(goal as GolfBallSpec["goals"][number])) return false;
        return true;
      }).length === 0
    );
  }, [budget, speed, cover, goal]);

  return (
    <section id="comparator" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5f733a]">
            20 Real Amazon Models Indexed
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-[#18181b] sm:text-3xl">
            Golf Ball Matcher &amp; Spec Comparator
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#52525b]">
            Filter Titleist, Callaway, TaylorMade, Bridgestone, Srixon, Vice, Kirkland, Wilson, and
            Noodle models by budget, driver swing speed, cover chemistry, and shot goal.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setBudget("all");
            setSpeed("all");
            setCover("all");
            setGoal("all");
          }}
          className="btn-outline self-start text-xs md:self-auto"
        >
          Reset Filters
        </button>
      </div>

      {/* Filter Bar */}
      <div className="teeshift-card mb-6 grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="filter-budget" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.05em] text-[#71717a]">
            Budget / Dozen
          </label>
          <select
            id="filter-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-lg border border-[#e4e4e7] bg-[#faf7f2] px-3 py-2 text-xs font-medium text-[#18181b] outline-none focus:border-[#18181b] focus:bg-white"
          >
            <option value="all">All Budgets ($16–$55)</option>
            <option value="under-22">Under $22 / doz</option>
            <option value="22-32">$22 – $32 / doz</option>
            <option value="33-42">$33 – $42 / doz</option>
            <option value="45-plus">$45+ Tour Tier</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-speed" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.05em] text-[#71717a]">
            Driver Swing Speed
          </label>
          <select
            id="filter-speed"
            value={speed}
            onChange={(e) => setSpeed(e.target.value)}
            className="w-full rounded-lg border border-[#e4e4e7] bg-[#faf7f2] px-3 py-2 text-xs font-medium text-[#18181b] outline-none focus:border-[#18181b] focus:bg-white"
          >
            <option value="all">Any Swing Speed</option>
            <option value="under-85">Under 85 mph (Slow / Senior)</option>
            <option value="85-95">85 – 95 mph (Moderate)</option>
            <option value="95-105">95 – 105 mph (Above Average)</option>
            <option value="105-plus">105+ mph (Fast / Tour)</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-cover" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.05em] text-[#71717a]">
            Cover Material
          </label>
          <select
            id="filter-cover"
            value={cover}
            onChange={(e) => setCover(e.target.value)}
            className="w-full rounded-lg border border-[#e4e4e7] bg-[#faf7f2] px-3 py-2 text-xs font-medium text-[#18181b] outline-none focus:border-[#18181b] focus:bg-white"
          >
            <option value="all">All Covers</option>
            <option value="ionomer">Ionomer / Surlyn (Durable &amp; Straight)</option>
            <option value="urethane">Cast Urethane (Wedge Spin &amp; Check)</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-goal" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.05em] text-[#71717a]">
            Primary Playing Goal
          </label>
          <select
            id="filter-goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full rounded-lg border border-[#e4e4e7] bg-[#faf7f2] px-3 py-2 text-xs font-medium text-[#18181b] outline-none focus:border-[#18181b] focus:bg-white"
          >
            <option value="all">Any Goal</option>
            <option value="anti-slice">Stop a Slice / Straight Flight</option>
            <option value="distance">Maximum Carry &amp; Rollout</option>
            <option value="soft-feel">Ultra-Soft Feel</option>
            <option value="wedge-spin">Greenside Wedge Spin</option>
          </select>
        </div>
      </div>

      {noExactMatch && (
        <div className="mb-5 rounded-xl border border-[#e2a878]/50 bg-[#faf7f2] px-4 py-3 text-xs text-[#52525b]">
          No single ball hits that exact combination—showing our 4 closest overall value picks below.
        </div>
      )}

      {/* Side-by-Side Comparison Table */}
      <div className="teeshift-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#e4e4e7] bg-[#faf7f2] text-[11px] font-semibold uppercase tracking-[0.05em] text-[#71717a]">
                <th className="px-4 py-3.5">Brand &amp; Model</th>
                <th className="px-3 py-3.5">$/Doz</th>
                <th className="px-3 py-3.5">Comp.</th>
                <th className="px-3 py-3.5">Build / Cover</th>
                <th className="px-3 py-3.5">Driver Spin</th>
                <th className="px-3 py-3.5">Wedge Spin</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f4f4f5]">
              {matches.map((ball) => (
                <tr key={ball.id} className="transition-colors hover:bg-[#faf7f2]/70">
                  <td className="px-4 py-3.5">
                    <div className="font-display text-sm font-semibold text-[#18181b]">
                      {ball.brand} {ball.model}
                    </div>
                    <div className="mt-0.5 max-w-xs text-[11px] text-[#71717a]">{ball.highlight}</div>
                    {ball.reviewSlug && (
                      <Link
                        href={`/${ball.reviewSlug}/`}
                        className="mt-1 inline-block text-[11px] font-semibold text-[#5f733a] underline-offset-2 hover:underline"
                      >
                        Read full comparison →
                      </Link>
                    )}
                  </td>
                  <td className="px-3 py-3.5 font-semibold text-[#18181b]">
                    ${ball.pricePerDozen}
                    <div className="text-[10px] font-normal text-[#71717a]">
                      ${(ball.pricePerDozen / 12).toFixed(2)}/ea
                    </div>
                  </td>
                  <td className="px-3 py-3.5 font-medium text-[#18181b]">
                    {ball.compression}
                    <div className="text-[10px] text-[#71717a]">{ball.feel}</div>
                  </td>
                  <td className="px-3 py-3.5 text-[#52525b]">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        ball.cover === "urethane"
                          ? "bg-[#18181b] text-white"
                          : "bg-[#f2e5c9] text-[#5f4720]"
                      }`}
                    >
                      {ball.layers}P · {ball.coverLabel}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 font-medium text-[#52525b]">{ball.driverSpin}</td>
                  <td className="px-3 py-3.5 font-medium text-[#52525b]">{ball.wedgeSpin}</td>
                  <td className="px-4 py-3.5 text-right">
                    <AmazonButton
                      queryUS={ball.queryUS}
                      queryES={ball.queryES}
                      label="Amazon"
                      variant="compact"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
