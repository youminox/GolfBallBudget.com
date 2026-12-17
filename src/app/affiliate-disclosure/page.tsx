import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Amazon Affiliate Disclosure`,
  description: `Official Amazon Associates Program disclosure for ${SITE_DOMAIN}, owned by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
  robots: { index: true, follow: true },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Affiliate Disclosure" }]} />
      <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#18181b] sm:text-4xl">
        Amazon Affiliate Disclosure
      </h1>
      <div className="mt-6 space-y-5 text-[15.5px] leading-[1.8] text-[#3f3f46]">
        <p>
          <strong>As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.</strong>
        </p>
        <p>
          In accordance with the Federal Trade Commission (FTC) 16 CFR Part 255 guidelines and the
          Amazon Associates Operating Agreement, please note that certain outbound links on{" "}
          {SITE_DOMAIN} are affiliate links pointing to Amazon.com (tracking ID:{" "}
          <code>charlielingan-20</code>) or Amazon.es (tracking ID: <code>charlielingan-21</code>)
          depending on your geographic region.
        </p>
        <p>
          If you click on an affiliate link and complete a qualifying purchase,{" "}
          <strong>{LEGAL_OWNER.name}</strong> (domiciled in {LEGAL_OWNER.location}) may receive a
          small referral commission at <strong>no additional cost to you</strong>. Prices,
          availability, and pack sizes displayed in our articles are estimates for comparison
          purposes and may change on Amazon at any time.
        </p>
        <p>
          All outbound affiliate links are marked with <code>rel=&quot;nofollow sponsored&quot;</code>{" "}
          in compliance with Google Search Essentials. Questions regarding this disclosure may be
          directed to{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-medium text-[#18181b] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
