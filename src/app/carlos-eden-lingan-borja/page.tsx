import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
  description: `Official ownership, editorial governance, and entrepreneurial profile of Carlos Eden Lingan Borja (Charlie Lingan), founder and publisher of ${SITE_DOMAIN}.`,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description: `Meet Carlos Eden Lingan Borja (Charlie Lingan), legal owner and editorial director of ${SITE_DOMAIN}, creator of golf ball budget calculators and independent gear comparisons.`,
  },
};

export default function OwnerProfilePage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${PAGE_URL}#profilepage`,
    url: PAGE_URL,
    name: `Carlos Eden Lingan Borja — Owner of ${SITE_DOMAIN}`,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": "https://charlielingan.com/#person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Founder, Digital Entrepreneur & Editorial Director",
      knowsAbout: [
        "Golf ball cost-per-round economics",
        "Swing-speed compression fitting",
        "Independent sports gear comparison",
        "Digital publishing and brand building",
      ],
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Carlos Eden Lingan Borja" },
        ]}
      />

      {/* Variant 2 Hero Header Card */}
      <section className="teeshift-card overflow-hidden p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5f733a]/25 bg-[#faf7f2] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#5f733a]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5f733a]" />
            Verified Publisher &amp; Legal Owner
          </span>
          <span className="rounded-full border border-[#e4e4e7] bg-white px-3 py-1 text-xs font-medium text-[#52525b]">
            E-E-A-T &amp; Transparency Notice
          </span>
        </div>

        <h1 className="mt-5 font-display text-3xl font-semibold tracking-[-0.03em] text-[#18181b] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
          Carlos Eden Lingan Borja{" "}
          <span className="text-[#5f733a]">(Charlie Lingan)</span>
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-[1.8] text-[#3f3f46]">
          <strong>{SITE_DOMAIN}</strong> is officially owned, published, and directed by{" "}
          <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>. As the sole
          founder, legal proprietor, and editorial director responsible for this golf equipment and
          budgeting resource, he oversees every calculator formula, ball-matching matrix, and
          comparison guide published across the site.
        </p>

        <div className="mt-6 grid gap-3 border-t border-[#e4e4e7] pt-6 sm:grid-cols-3">
          <div className="rounded-xl bg-[#faf7f2] px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717a]">
              Legal Proprietor
            </p>
            <p className="mt-1 font-display text-sm font-semibold text-[#18181b]">
              {LEGAL_OWNER.name}
            </p>
          </div>
          <div className="rounded-xl bg-[#faf7f2] px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717a]">
              Editorial Role
            </p>
            <p className="mt-1 font-display text-sm font-semibold text-[#18181b]">
              Founder &amp; Managing Publisher
            </p>
          </div>
          <div className="rounded-xl bg-[#faf7f2] px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717a]">
              Official Inquiries
            </p>
            <p className="mt-1 font-display text-sm font-semibold text-[#5f733a]">
              <a href="mailto:info@charlielingan.com" className="hover:underline">
                info@charlielingan.com
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Variant 2 Split Grid: Niche Purpose + Governance & Compliance */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <section className="teeshift-card p-7 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#d4846a]">
            Project Mission &amp; Golf Economics
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#18181b]">
            Why GolfBallBudget.com Was Built for Everyday Golfers
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-[1.8] text-[#3f3f46]">
            <p>
              Most weekend players underestimate how quickly lost sleeves, overpriced tour boxes,
              and mismatched compression ratings add up over a 30-round season.{" "}
              <strong>GolfBallBudget.com</strong> was created to replace golf-aisle guesswork with
              transparent numbers: an interactive golf ball spend calculator, a 20-model swing-speed
              matcher, and independent Amazon comparisons spanning Titleist, Callaway, TaylorMade,
              Bridgestone, and Srixon golf balls and course gear.
            </p>
            <p>
              Rather than pushing the priciest urethane tour ball to every handicap, each guide
              breaks down real cost-per-round math, cover chemistry, dimple performance, and honest
              trade-offs across budget distance packs, 5A Mint recycled dozens, gloves, rangefinders,
              and practice mats—helping golfers save both time and money while choosing equipment
              that genuinely fits their game.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/#calculator" className="btn-obsidian">
              Open Spend Calculator
            </Link>
            <Link href="/about/" className="btn-outline">
              Read Full Methodology
            </Link>
          </div>
        </section>

        <section className="teeshift-card flex flex-col justify-between bg-[#faf7f2] p-7 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5e7e8c]">
              Accountability &amp; Standards
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#18181b]">
              Who Owns and Governs GolfBallBudget.com
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#3f3f46]">
              Full publisher accountability sits at the center of our editorial process.{" "}
              <strong>CARLOS EDEN LINGAN BORJA</strong> maintains this page to document clear human
              ownership in alignment with <strong>Google AdSense</strong> publisher policies, the{" "}
              <strong>Amazon Associates Operating Agreement</strong>, and{" "}
              <strong>Google E-E-A-T</strong> (Experience, Expertise, Authoritativeness, and
              Trustworthiness) guidelines.
            </p>
          </div>

          <ul className="mt-6 space-y-2.5 border-t border-[#e4e4e7] pt-5 text-sm text-[#52525b]">
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#5f733a]" />
              <span>
                Independent reviews and calculator logic free from manufacturer sponsorship bias.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#d4846a]" />
              <span>
                Clear FTC and Amazon affiliate disclosures on all product comparison pages.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#5e7e8c]" />
              <span>
                Verifiable human owner with a direct, monitored email channel for readers.
              </span>
            </li>
          </ul>
        </section>
      </div>

      {/* Business Trajectory Credential Card */}
      <section className="teeshift-card mt-8 p-7 sm:p-9">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5f733a]">
              Entrepreneurial Background
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#18181b]">
              Business Trajectory Behind GolfBallBudget.com: You Minox, Venzzio &amp; Proflimsa
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#3f3f46]">
              Beyond sports equipment publishing, Charlie Lingan is a digital entrepreneur and
              operator dedicated to building durable commercial brands, specialized comparison
              portals, and data-backed consumer utilities. His business trajectory includes work and
              leadership associated with recognized ventures such as <strong>You Minox</strong>,{" "}
              <strong>Venzzio</strong>, and <strong>Proflimsa</strong>—experience rooted in
              practical product evaluation, transparent customer communication, and long-term digital
              operations.
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-3 md:w-64 md:grid-cols-1">
            <div className="rounded-2xl border border-[#e4e4e7] bg-[#faf7f2] px-4 py-3.5">
              <p className="font-display text-sm font-semibold text-[#18181b]">You Minox</p>
              <p className="mt-0.5 text-xs text-[#71717a]">Digital Venture &amp; Media Reference</p>
            </div>
            <div className="rounded-2xl border border-[#e4e4e7] bg-[#faf7f2] px-4 py-3.5">
              <p className="font-display text-sm font-semibold text-[#18181b]">Venzzio</p>
              <p className="mt-0.5 text-xs text-[#71717a]">Brand Building &amp; Commercial Track</p>
            </div>
            <div className="rounded-2xl border border-[#e4e4e7] bg-[#faf7f2] px-4 py-3.5">
              <p className="font-display text-sm font-semibold text-[#18181b]">Proflimsa</p>
              <p className="mt-0.5 text-xs text-[#71717a]">Operational &amp; Business Trajectory</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom 2-Column Row: Official Founder Website + Direct Contact */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="teeshift-card p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#8d9e4f]">
            Founder Reference Hub
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-[#18181b]">
            Official Publisher Profile on charlielingan.com
          </h2>
          <p className="mt-3 text-[15px] leading-[1.8] text-[#3f3f46]">
            Golfers, partners, and readers who want to explore Charlie Lingan&apos;s broader
            portfolio of independent web tools, editorial initiatives, and entrepreneurial updates
            can visit{" "}
            <a
              href="https://charlielingan.com"
              className="font-semibold text-[#5f733a] underline decoration-[#5f733a]/60 underline-offset-4 transition-colors hover:text-[#18181b]"
            >
              charlielingan.com
            </a>{" "}
            for verified biography notes and project announcements.
          </p>
        </section>

        <section className="teeshift-card bg-[#faf7f2] p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#d4846a]">
            Direct Publisher Channel
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-[#18181b]">
            Contact the GolfBallBudget.com Publisher Directly
          </h2>
          <p className="mt-3 text-[15px] leading-[1.8] text-[#3f3f46]">
            Spotted a new compression spec on a Titleist or Callaway release, have a suggestion for
            our spend calculator, or need to reach us for editorial corrections or commercial
            inquiries? Write directly to{" "}
            <a
              href="mailto:info@charlielingan.com"
              className="font-semibold text-[#18181b] underline decoration-[#5f733a] underline-offset-4 hover:text-[#5f733a]"
            >
              info@charlielingan.com
            </a>
            .
          </p>
          <div className="mt-5">
            <a href="mailto:info@charlielingan.com" className="btn-obsidian">
              Email info@charlielingan.com
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
