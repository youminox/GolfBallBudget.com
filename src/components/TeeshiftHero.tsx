"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import GolfBallBudgetCalculator from "./GolfBallBudgetCalculator";

interface TeeshiftHeroProps {
  activeCount: number;
  imageReviewCount: number;
}

export default function TeeshiftHero({ activeCount, imageReviewCount }: TeeshiftHeroProps) {
  const mountainsRef = useRef<SVGGElement | null>(null);
  const fairwayRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 600);
        if (mountainsRef.current) {
          mountainsRef.current.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
        }
        if (fairwayRef.current) {
          fairwayRef.current.style.transform = `translate3d(0, ${y * 0.03}px, 0)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Upper ~40% Pure Crisp White Sky -> Soft Horizon Watercolor Desert Golf Course */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[560px] sm:h-[620px] select-none"
      >
        <svg
          viewBox="0 0 1440 620"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="skyMist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="32%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="60%" stopColor="#FAF7F2" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#F6EDE0" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="mesaFar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6B89C" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#D4846A" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="mesaMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D4846A" stopOpacity="0.72" />
              <stop offset="55%" stopColor="#E2A878" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#C89082" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="desertFloor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EADBC3" />
              <stop offset="45%" stopColor="#DFCFAF" />
              <stop offset="100%" stopColor="#C9B78F" />
            </linearGradient>
            <linearGradient id="fairwayMain" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8C468" />
              <stop offset="50%" stopColor="#8D9E4F" />
              <stop offset="100%" stopColor="#6D7F3E" />
            </linearGradient>
            <linearGradient id="pondWater" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#BFD3DC" />
              <stop offset="45%" stopColor="#7C9BA8" />
              <stop offset="100%" stopColor="#5E7E8C" />
            </linearGradient>
            <linearGradient id="topFadeMask" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="bottomFadeMask" x1="0" y1="0" x2="0" y2="1">
              <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
            </linearGradient>
            <filter id="watercolorSoft" x="-5%" y="-5%" width="110%" height="110%">
              <feGaussianBlur stdDeviation="2.5" />
            </filter>
          </defs>

          {/* Warm Sky Mist */}
          <rect width="1440" height="620" fill="url(#skyMist)" />

          {/* Far & Mid Terracotta Sandstone Mesas (Parallax Layer 1) */}
          <g ref={mountainsRef} style={{ willChange: "transform" }}>
            <path
              d="M0 320 L110 250 L210 265 L310 210 L430 230 L560 285 L700 245 L830 260 L960 195 L1100 215 L1220 265 L1340 220 L1440 248 L1440 420 L0 420 Z"
              fill="url(#mesaFar)"
              filter="url(#watercolorSoft)"
            />
            <path
              d="M-20 365 L85 310 L175 292 L245 315 L360 268 L475 295 L590 340 L740 318 L865 276 L990 252 L1110 286 L1245 258 L1365 296 L1460 280 L1460 440 L-20 440 Z"
              fill="url(#mesaMid)"
              filter="url(#watercolorSoft)"
            />
          </g>

          {/* Sunlit Desert Floor, Fairway, Bunkers, Pond & Saguaros (Parallax Layer 2) */}
          <g ref={fairwayRef} style={{ willChange: "transform" }}>
            <path
              d="M0 390 Q360 365 720 385 T1440 375 L1440 620 L0 620 Z"
              fill="url(#desertFloor)"
            />

            {/* Soft Desert Scrub / Rolling Hills */}
            <path
              d="M0 435 Q240 400 520 435 T1080 420 T1440 440 L1440 620 L0 620 Z"
              fill="#B9B97E"
              opacity="0.55"
            />

            {/* Manicured Fairway & Putting Green */}
            <path
              d="M120 620 C240 500 480 455 760 458 C1020 460 1240 505 1380 620 Z"
              fill="url(#fairwayMain)"
              opacity="0.92"
            />
            {/* Sunlit Green Crown */}
            <ellipse cx="730" cy="492" rx="220" ry="38" fill="#B8C468" opacity="0.65" />
            <ellipse cx="730" cy="496" rx="150" ry="22" fill="#A2B356" opacity="0.7" />

            {/* Sculpted Cream Sand Bunkers (Right) */}
            <path
              d="M930 518 C985 496 1090 498 1138 525 C1155 535 1132 558 1072 560 C1005 562 910 538 930 518 Z"
              fill="#D6BE96"
            />
            <path
              d="M938 523 C990 505 1085 508 1126 529 C1138 536 1118 553 1068 555 C1008 556 924 538 938 523 Z"
              fill="#F2E5C9"
            />
            <path
              d="M1155 548 C1195 536 1265 540 1290 560 C1298 568 1272 582 1228 580 C1180 578 1138 558 1155 548 Z"
              fill="#F2E5C9"
              opacity="0.9"
            />

            {/* Tranquil Desert Pond (Lower Left) */}
            <path
              d="M110 545 C185 512 340 508 430 536 C470 549 448 584 360 594 C245 606 75 574 110 545 Z"
              fill="#7A6F58"
              opacity="0.35"
            />
            <path
              d="M122 548 C192 518 336 514 420 539 C452 549 434 579 354 588 C248 598 92 572 122 548 Z"
              fill="url(#pondWater)"
            />
            <ellipse cx="272" cy="548" rx="95" ry="11" fill="#E9F2F6" opacity="0.45" />

            {/* Left Saguaro Cacti */}
            <g fill="#5F733A">
              <rect x="88" y="210" width="22" height="260" rx="11" />
              <path d="M88 320 H66 A10 10 0 0 1 56 310 V272 A9 9 0 0 1 74 272 V302 H88 Z" />
              <path d="M110 288 H132 A10 10 0 0 0 142 278 V238 A9 9 0 0 0 124 238 V270 H110 Z" />
              <rect x="195" y="295" width="14" height="145" rx="7" fill="#6F8347" />
              <path d="M195 352 H182 A6 6 0 0 1 176 346 V324 A5 5 0 0 1 186 324 V342 H195 Z" fill="#6F8347" />
              {/* Right Saguaro Cactus */}
              <rect x="1310" y="270" width="18" height="205" rx="9" fill="#5F733A" />
              <path d="M1310 355 H1292 A8 8 0 0 1 1284 347 V316 A7 7 0 0 1 1298 316 V341 H1310 Z" fill="#5F733A" />
              <path d="M1328 335 H1346 A8 8 0 0 0 1354 327 V300 A7 7 0 0 0 1340 300 V321 H1328 Z" fill="#5F733A" />
            </g>

            {/* Delicate White Flagstick / Pin on Green */}
            <g>
              <line x1="720" y1="494" x2="720" y2="442" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
              <polygon points="720,443 744,451 720,459" fill="#FFFFFF" opacity="0.95" />
              <ellipse cx="720" cy="495" rx="5" ry="2" fill="#3F4D25" />
            </g>
          </g>

          {/* Top & Bottom Soft White Atmospheric Fades */}
          <rect width="1440" height="620" fill="url(#topFadeMask)" />
          <rect width="1440" height="620" fill="url(#bottomFadeMask)" />
        </svg>
      </div>

      {/* Foreground Content Straddling Sky & Desert Horizon */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e4e4e7] bg-white px-3.5 py-1 text-[11px] font-medium text-[#52525b] shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8d9e4f]" />
            <span>
              {activeCount} Live US Guides · {imageReviewCount} Photo Buying Comparisons
            </span>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#18181b] sm:text-5xl md:text-[56px]">
            Play smarter golf balls.{" "}
            <span className="text-[#5f733a]">Spend half as much.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#52525b] sm:text-base">
            Calculate your true annual golf ball spend, match your swing speed to real Amazon models
            from Titleist, Callaway, TaylorMade, Bridgestone, and Srixon, and stop paying $55 for
            balls built for tour pros.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="#comparator" className="btn-obsidian">
              Match Your Golf Ball
            </a>
            <Link href="/#photo-guides" className="btn-outline">
              Browse Top 20 Photo Guides
            </Link>
          </div>
        </div>

        {/* Centered Floating Teeshift Calculator Card */}
        <GolfBallBudgetCalculator />
      </div>
    </section>
  );
}
