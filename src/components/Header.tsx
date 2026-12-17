"use client";

import Link from "next/link";
import { useState } from "react";
import { openChat } from "@/lib/chat-constants";
import { SITE_NAME } from "@/lib/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e4e4e7]/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left Navigation (Teeshift minimal airy cadence) */}
        <nav aria-label="Primary Left" className="hidden items-center gap-6 text-[13px] font-medium text-[#52525b] md:flex">
          <Link href="/#calculator" className="transition-colors hover:text-[#18181b]">
            Budget Calculator
          </Link>
          <Link href="/#comparator" className="transition-colors hover:text-[#18181b]">
            Ball Matcher
          </Link>
          <Link href="/category/budget-and-distance-golf-balls/" className="transition-colors hover:text-[#18181b]">
            Budget Balls
          </Link>
        </nav>

        {/* Centered Wordmark (Teeshift signature golf-flag-in-hole + compact sans) */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-display text-[15px] font-semibold tracking-[-0.02em] text-[#18181b] transition-opacity hover:opacity-80"
        >
          <svg className="h-5 w-5 text-[#18181b]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9.5 19V4.5L17.5 7.8L9.5 11"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6 19.5C7.8 18.6 10 18.2 12 18.2C14 18.2 16.2 18.6 18 19.5"
              stroke="#5f733a"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </svg>
          <span>{SITE_NAME}</span>
          <span className="hidden rounded-full border border-[#e4e4e7] bg-[#faf7f2] px-2 py-0.5 text-[10px] font-medium text-[#71717a] sm:inline-block">
            .com
          </span>
        </Link>

        {/* Right Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/category/golf-ball-comparisons/"
            className="text-[13px] font-medium text-[#52525b] transition-colors hover:text-[#18181b]"
          >
            Ball vs. Ball
          </Link>
          <Link
            href="/guides/"
            className="text-[13px] font-medium text-[#52525b] transition-colors hover:text-[#18181b]"
          >
            All Guides
          </Link>
          <button
            type="button"
            onClick={() => openChat()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#e4e4e7] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#18181b] transition-all hover:border-[#18181b] hover:bg-[#faf7f2] cursor-pointer"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#8d9e4f]" />
            Ask AI Caddie
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e4e4e7] text-[#18181b] md:hidden"
        >
          {menuOpen ? (
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          ) : (
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
              <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#e4e4e7] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-[#52525b]">
            <Link href="/#calculator" onClick={() => setMenuOpen(false)} className="hover:text-[#18181b]">
              Budget Calculator
            </Link>
            <Link href="/#comparator" onClick={() => setMenuOpen(false)} className="hover:text-[#18181b]">
              Ball Matcher &amp; Comparator
            </Link>
            <Link href="/category/budget-and-distance-golf-balls/" onClick={() => setMenuOpen(false)} className="hover:text-[#18181b]">
              Budget &amp; Distance Balls
            </Link>
            <Link href="/category/tour-and-urethane-golf-balls/" onClick={() => setMenuOpen(false)} className="hover:text-[#18181b]">
              Tour &amp; Urethane Balls
            </Link>
            <Link href="/category/golf-ball-comparisons/" onClick={() => setMenuOpen(false)} className="hover:text-[#18181b]">
              Head-to-Head Comparisons
            </Link>
            <Link href="/guides/" onClick={() => setMenuOpen(false)} className="hover:text-[#18181b]">
              Browse All Guides
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openChat();
              }}
              className="btn-obsidian mt-1 w-full"
            >
              Ask AI Caddie
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
