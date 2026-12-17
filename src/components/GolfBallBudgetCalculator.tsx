"use client";

import { useMemo, useState } from "react";
import AmazonButton from "./AmazonButton";

const PRICE_PRESETS = [
  { label: "$18 Budget", value: 18, note: "Distance+ / Noodle / Warbird" },
  { label: "$25 Soft", value: 25, note: "Supersoft / Soft Feel / e6" },
  { label: "$35 Value Tour", value: 35, note: "Q-Star Tour / Vice Pro" },
  { label: "$55 Tour", value: 55, note: "Pro V1 / TP5 / Chrome Tour" },
] as const;

const HAZARD_PROFILES = [
  { id: "open", label: "Open Parkland", multiplier: 1.0, hint: "Wide fairways, minimal OB" },
  { id: "desert", label: "Target / Desert", multiplier: 1.15, hint: "Scrub, rocks & cart-path scuffs" },
  { id: "water", label: "Water-Heavy", multiplier: 1.25, hint: "Forced carries & pond hazards" },
] as const;

export default function GolfBallBudgetCalculator() {
  const [roundsPerMonth, setRoundsPerMonth] = useState(4);
  const [ballsLostPerRound, setBallsLostPerRound] = useState(2.5);
  const [pricePerDozen, setPricePerDozen] = useState(35);
  const [hazardId, setHazardId] = useState<(typeof HAZARD_PROFILES)[number]["id"]>("desert");

  const stats = useMemo(() => {
    const hazard = HAZARD_PROFILES.find((h) => h.id === hazardId) || HAZARD_PROFILES[0];
    const effectiveLost = ballsLostPerRound * hazard.multiplier;
    const costPerBall = pricePerDozen / 12;
    const ballsPerMonth = roundsPerMonth * effectiveLost;
    const ballsPerYear = ballsPerMonth * 12;
    const dozensPerYear = ballsPerYear / 12;
    const monthlySpend = ballsPerMonth * costPerBall;
    const annualSpend = ballsPerYear * costPerBall;
    const costPerRound = effectiveLost * costPerBall;

    // 3 savings strategies
    const valueUrethaneDozen = 34;
    const budgetSoftDozen = 23;
    const recycled5ADozen = 22;

    const saveValueUrethane = Math.max(0, annualSpend - dozensPerYear * valueUrethaneDozen);
    const saveBudgetSoft = Math.max(0, annualSpend - dozensPerYear * budgetSoftDozen);
    const saveRecycled5A = Math.max(0, annualSpend - dozensPerYear * recycled5ADozen);
    const retrieverRecoveredPerRound = Math.min(effectiveLost * 0.45, hazardId === "water" ? 1.8 : 1.1);
    const saveRetriever = Math.max(0, retrieverRecoveredPerRound * 12 * roundsPerMonth * costPerBall - 25);

    const bestStrategy =
      pricePerDozen >= 42
        ? {
            title: "Switch to $34 Value Urethane or 5A Mint Recycled",
            savings: Math.round(Math.max(saveValueUrethane, saveRecycled5A)),
            queryUS: "Srixon Q-Star Tour Golf Balls",
            queryES: "Srixon Q-Star Tour bolas de golf",
            cta: "Compare Value Urethane on Amazon",
          }
        : pricePerDozen >= 28 && effectiveLost >= 2.5
        ? {
            title: "Drop to $23 Soft 2-Piece + 18ft Ball Retriever",
            savings: Math.round(saveBudgetSoft + saveRetriever * 0.4),
            queryUS: "Callaway Supersoft Golf Balls 1 dozen",
            queryES: "Callaway Supersoft bolas de golf",
            cta: "See Callaway Supersoft on Amazon",
          }
        : {
            title: "Buy Bulk 48-Packs & Pack a Telescopic Retriever",
            savings: Math.round(Math.max(saveRetriever, annualSpend * 0.22)),
            queryUS: "Prowithlin Telescopic Golf Ball Retriever 18ft",
            queryES: "recogebolas golf telescopico",
            cta: "Check 18ft Retriever on Amazon",
          };

    return {
      effectiveLost,
      costPerBall,
      dozensPerYear,
      monthlySpend,
      annualSpend,
      costPerRound,
      saveValueUrethane,
      saveBudgetSoft,
      saveRecycled5A,
      saveRetriever,
      bestStrategy,
    };
  }, [roundsPerMonth, ballsLostPerRound, pricePerDozen, hazardId]);

  return (
    <div id="calculator" className="teeshift-card mx-auto w-full max-w-4xl scroll-mt-24 p-5 sm:p-8">
      <div className="mb-6 flex flex-col gap-1.5 border-b border-[#f4f4f5] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e4e7] bg-[#faf7f2] px-2.5 py-0.5 text-[11px] font-semibold text-[#5f733a]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8d9e4f]" />
            Interactive Spend Estimator
          </span>
          <h2 className="mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-[#18181b] sm:text-2xl">
            Golf Ball Budget Calculator
          </h2>
          <p className="text-xs text-[#71717a] sm:text-sm">
            Estimate monthly and annual golf ball spend—and see exact savings from switching boxes.
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#71717a]">
            Cost Per Ball
          </p>
          <p className="font-display text-lg font-semibold text-[#18181b]">
            ${stats.costPerBall.toFixed(2)}
            <span className="text-xs font-normal text-[#71717a]"> / ball</span>
          </p>
        </div>
      </div>

      <div className="grid gap-7 lg:grid-cols-12">
        {/* Left: Controls */}
        <div className="space-y-5 lg:col-span-7">
          {/* Quick Price Presets */}
          <div>
            <label className="mb-2 block text-xs font-medium text-[#52525b]">
              Current Ball Tier (Price per Dozen)
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PRICE_PRESETS.map((preset) => {
                const active = pricePerDozen === preset.value;
                return (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setPricePerDozen(preset.value)}
                    className={`rounded-lg border px-2.5 py-2 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#18181b] bg-[#18181b] text-white"
                        : "border-[#e4e4e7] bg-white text-[#18181b] hover:border-[#a1a1aa] hover:bg-[#faf7f2]"
                    }`}
                  >
                    <div className="text-xs font-semibold leading-tight">{preset.label}</div>
                    <div
                      className={`mt-0.5 truncate text-[10px] ${
                        active ? "text-[#d4d4d8]" : "text-[#71717a]"
                      }`}
                    >
                      {preset.note}
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex items-center gap-3">
              <input
                type="range"
                min={14}
                max={60}
                step={1}
                value={pricePerDozen}
                onChange={(e) => setPricePerDozen(Number(e.target.value))}
                aria-label="Custom price per dozen"
                className="golf-slider"
              />
              <span className="w-16 shrink-0 rounded-md border border-[#e4e4e7] bg-[#faf7f2] py-1 text-center text-xs font-semibold text-[#18181b]">
                ${pricePerDozen}/dz
              </span>
            </div>
          </div>

          {/* Rounds per month */}
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <label htmlFor="rounds-slider" className="font-medium text-[#52525b]">
                Rounds Played per Month (18 holes)
              </label>
              <span className="font-semibold text-[#18181b]">
                {roundsPerMonth} {roundsPerMonth === 1 ? "round" : "rounds"} ({roundsPerMonth * 12}/yr)
              </span>
            </div>
            <input
              id="rounds-slider"
              type="range"
              min={1}
              max={16}
              step={1}
              value={roundsPerMonth}
              onChange={(e) => setRoundsPerMonth(Number(e.target.value))}
              className="golf-slider"
            />
          </div>

          {/* Balls lost per round */}
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <label htmlFor="lost-slider" className="font-medium text-[#52525b]">
                Balls Lost or Scuffed per Round
              </label>
              <span className="font-semibold text-[#18181b]">
                {ballsLostPerRound.toFixed(1)} balls
              </span>
            </div>
            <input
              id="lost-slider"
              type="range"
              min={0.5}
              max={8}
              step={0.5}
              value={ballsLostPerRound}
              onChange={(e) => setBallsLostPerRound(Number(e.target.value))}
              className="golf-slider"
            />
          </div>

          {/* Course Hazard Profile */}
          <div>
            <span className="mb-2 block text-xs font-medium text-[#52525b]">
              Typical Course Hazard Profile
            </span>
            <div className="grid grid-cols-3 gap-2">
              {HAZARD_PROFILES.map((hp) => {
                const active = hazardId === hp.id;
                return (
                  <button
                    key={hp.id}
                    type="button"
                    onClick={() => setHazardId(hp.id)}
                    className={`rounded-lg border px-2.5 py-2 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#5f733a] bg-[#f4f7ee] text-[#18181b]"
                        : "border-[#e4e4e7] bg-white text-[#52525b] hover:bg-[#faf7f2]"
                    }`}
                  >
                    <div className="text-[11px] font-semibold">{hp.label}</div>
                    <div className="text-[10px] text-[#71717a]">{hp.hint}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Results Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e4e4e7] bg-[#faf7f2] p-5 lg:col-span-5">
          <div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#e4e4e7] bg-white p-3.5">
                <p className="text-[11px] font-medium text-[#71717a]">Monthly Spend</p>
                <p className="mt-0.5 font-display text-2xl font-bold tracking-[-0.03em] text-[#18181b]">
                  ${Math.round(stats.monthlySpend)}
                </p>
              </div>
              <div className="rounded-xl border border-[#18181b] bg-[#18181b] p-3.5 text-white">
                <p className="text-[11px] font-medium text-[#a1a1aa]">Annual Spend</p>
                <p className="mt-0.5 font-display text-2xl font-bold tracking-[-0.03em]">
                  ${Math.round(stats.annualSpend)}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl border border-[#e4e4e7] bg-white px-3.5 py-2.5 text-xs">
              <span className="text-[#52525b]">
                <strong className="text-[#18181b]">{stats.dozensPerYear.toFixed(1)}</strong> dozens/yr
              </span>
              <span className="text-[#d4d4d8]">|</span>
              <span className="text-[#52525b]">
                <strong className="text-[#18181b]">${stats.costPerRound.toFixed(2)}</strong>/round
              </span>
            </div>

            {/* 3-Strategy Savings */}
            <div className="mt-4 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5f733a]">
                Annual Savings Simulator
              </p>
              <div className="flex items-center justify-between text-xs text-[#52525b]">
                <span>Switch to $34 Value Urethane</span>
                <span className="font-semibold text-[#18181b]">
                  {stats.saveValueUrethane > 0 ? `Save $${Math.round(stats.saveValueUrethane)}/yr` : "Already below"}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#52525b]">
                <span>Buy 5A Mint Recycled ($22/dz)</span>
                <span className="font-semibold text-[#18181b]">
                  {stats.saveRecycled5A > 0 ? `Save $${Math.round(stats.saveRecycled5A)}/yr` : "Already below"}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#52525b]">
                <span>Use 18ft Ball Retriever (net)</span>
                <span className="font-semibold text-[#5f733a]">
                  Save ${Math.round(stats.saveRetriever)}/yr
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-[#e4e4e7] pt-4">
            <p className="mb-2 text-[11px] font-medium text-[#52525b]">
              Top move: <strong className="text-[#18181b]">{stats.bestStrategy.title}</strong>
              {stats.bestStrategy.savings > 15 ? ` (~$${stats.bestStrategy.savings}/yr saved)` : ""}
            </p>
            <AmazonButton
              queryUS={stats.bestStrategy.queryUS}
              queryES={stats.bestStrategy.queryES}
              label={stats.bestStrategy.cta}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
