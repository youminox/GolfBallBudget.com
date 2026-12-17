import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `About & Editorial Methodology`,
  description: `Learn how ${SITE_DOMAIN} evaluates golf balls, gloves, rangefinders, bags, and practice gear using real specs, launch-monitor data, and cost-per-round math.`,
  alternates: { canonical: `${SITE_URL}/about/` },
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About & Methodology" }]} />
      <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#18181b] sm:text-4xl">
        About {SITE_DOMAIN} &amp; Editorial Methodology
      </h1>
      <div className="mt-6 space-y-5 text-[15.5px] leading-[1.8] text-[#3f3f46]">
        <p>
          <strong>{SITE_DOMAIN}</strong> is an independent English-language golf equipment and
          cost-optimization guide created for US recreational golfers, weekend league players, and
          improving single-digit handicappers. Our mission is straightforward: help everyday players
          understand what they actually spend per year on golf balls and accessories—and match them
          with verified brands and models that deliver the highest on-course performance per dollar.
        </p>
        <h2 className="pt-2 font-display text-xl font-semibold text-[#18181b]">
          How We Research &amp; Evaluate Products
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Published Engineering Specifications:</strong> We audit compression ratings,
            layer counts (2-piece through 5-piece), cover chemistry (cast thermoset urethane, TPU,
            ionomer/Surlyn), dimple counts, and USGA conformance limits directly from manufacturers
            and independent lab databases.
          </li>
          <li>
            <strong>Real Cost-Per-Round Economics:</strong> Every comparison factors in realistic
            US retail pricing per dozen, multi-dozen bulk discounts, 5A Mint recycled vs.
            refurbished differences, and expected lost-ball rates across open parkland, desert, and
            water-heavy courses.
          </li>
          <li>
            <strong>Real Models Only — Zero Generic Fillers:</strong> We only evaluate verifiable
            models sold on Amazon (Titleist, Callaway, TaylorMade, Bridgestone, Srixon, Kirkland
            Signature, Vice, Wilson, Noodle, FootJoy, Bushnell, Garmin, Sun Mountain, Clicgear,
            GoSports, Spornia, Rukket, and more).
          </li>
          <li>
            <strong>Honest Trade-Offs:</strong> Every recommended model includes clear downsides
            (such as higher driver spin, firmer putter acoustics, or reduced wedge check on firm
            greens) so you know exactly which box fits your swing speed and handicap.
          </li>
        </ul>
        <h2 className="pt-2 font-display text-xl font-semibold text-[#18181b]">
          Ownership &amp; Editorial Independence
        </h2>
        <p>
          {SITE_DOMAIN} is owned and published by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          {LEGAL_OWNER.location}. For editorial inquiries, corrections, or partnership questions,
          contact{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-medium text-[#18181b] underline">
            {LEGAL_OWNER.email}
          </a>
          . Affiliate commissions from Amazon never dictate our rankings or prevent us from
          recommending lower-priced models when they offer better value.
        </p>
      </div>
      <AmazonAffiliateBox products={[CATALOG.CALLAWAY_SUPERSOFT]} />
    </div>
  );
}
