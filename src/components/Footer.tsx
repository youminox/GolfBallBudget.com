import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#e4e4e7] bg-[#faf7f2]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-base font-semibold tracking-[-0.02em] text-[#18181b]"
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
              <span>{SITE_NAME}.com</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#52525b]">
              Independent US golf ball economics, interactive spend calculators, swing-speed fitting charts,
              and honest comparisons of real Amazon golf equipment from Titleist, Callaway, TaylorMade,
              Bridgestone, Srixon, and top value brands.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#71717a]">
              This website is owned by{" "}
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-semibold text-[#18181b] underline decoration-[#5f733a]/50 underline-offset-2 transition-colors hover:text-[#5f733a]"
              >
                CARLOS EDEN LINGAN BORJA
              </Link>
              . Contact:{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-[#18181b]">
                {LEGAL_OWNER.email}
              </a>
              .
            </p>
          </div>

          <div className="md:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#71717a]">
              Editorial Hubs
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-[#52525b] sm:grid-cols-2">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="transition-colors hover:text-[#18181b]">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#71717a]">
              Tools &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#52525b]">
              <li>
                <Link href="/#calculator" className="transition-colors hover:text-[#18181b]">
                  Spend Calculator
                </Link>
              </li>
              <li>
                <Link href="/#comparator" className="transition-colors hover:text-[#18181b]">
                  Ball Matcher
                </Link>
              </li>
              <li>
                <Link href="/about/" className="transition-colors hover:text-[#18181b]">
                  About &amp; Methodology
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="transition-colors hover:text-[#18181b]">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="transition-colors hover:text-[#18181b]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="transition-colors hover:text-[#18181b]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="transition-colors hover:text-[#18181b]">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#e4e4e7] pt-6 text-xs text-[#71717a] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. All rights reserved.
          </p>
          <p>
            As an Amazon Associate, we earn from qualifying purchases (US: charlielingan-20 · ES: charlielingan-21).
          </p>
        </div>
      </div>
    </footer>
  );
}
