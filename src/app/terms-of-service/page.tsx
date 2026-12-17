import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LAUNCH_DATE, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Service`,
  description: `Terms of Service governing access to ${SITE_DOMAIN}, its interactive calculators, and editorial content.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
  robots: { index: true, follow: true },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
      <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#18181b] sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-2 text-xs text-[#71717a]">Last updated: {LAUNCH_DATE}</p>
      <div className="mt-6 space-y-5 text-[15.5px] leading-[1.8] text-[#3f3f46]">
        <p>
          By accessing <strong>{SITE_DOMAIN}</strong> (operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in {LEGAL_OWNER.location}), you agree to be
          bound by these Terms of Service and all applicable laws.
        </p>
        <h2 className="pt-2 font-display text-xl font-semibold text-[#18181b]">
          1. Informational Purpose Only
        </h2>
        <p>
          All golf ball spend estimates, compression charts, USGA rule summaries, and product
          comparisons published on {SITE_DOMAIN} are provided for general informational and
          educational purposes. Before competing in sanctioned tournaments, verify local rules and
          current USGA/R&amp;A conforming ball lists directly with your tournament committee.
        </p>
        <h2 className="pt-2 font-display text-xl font-semibold text-[#18181b]">
          2. Third-Party Retailers &amp; Pricing
        </h2>
        <p>
          {SITE_DOMAIN} does not manufacture, sell, or ship golf equipment. Product prices, specs,
          warranties, and returns are governed solely by the third-party merchant (such as Amazon)
          where you complete your purchase.
        </p>
        <h2 className="pt-2 font-display text-xl font-semibold text-[#18181b]">
          3. Intellectual Property
        </h2>
        <p>
          All original articles, calculators, code, layouts, and visual graphics on {SITE_DOMAIN}{" "}
          belong to {LEGAL_OWNER.name}. Brand names (including Titleist, Callaway, TaylorMade,
          Bridgestone, Srixon, FootJoy, Bushnell, and Garmin) are trademarks of their respective
          owners and are referenced strictly for nominative review and comparison purposes.
        </p>
        <h2 className="pt-2 font-display text-xl font-semibold text-[#18181b]">4. Contact</h2>
        <p>
          Direct legal or terms inquiries to{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
