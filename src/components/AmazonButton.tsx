"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryUS: string;
  queryES: string;
  label?: string;
  variant?: "primary" | "outline" | "compact";
  className?: string;
}

export default function AmazonButton({
  queryUS,
  queryES,
  label = "Check Price on Amazon",
  variant = "primary",
  className = "",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonSearchUrl(queryUS, queryES, region);
  const storeLabel = region === "ES" ? "Amazon.es" : "Amazon.com";
  const resolvedLabel = label.includes("Amazon") ? label : `${label} · ${storeLabel}`;

  const base =
    variant === "outline"
      ? "btn-outline"
      : variant === "compact"
      ? "inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#18181b] px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-[#27272a]"
      : "btn-obsidian";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener"
      className={`${base} ${className}`.trim()}
    >
      <span>{resolvedLabel}</span>
      <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
