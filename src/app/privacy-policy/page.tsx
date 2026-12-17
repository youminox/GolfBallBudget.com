import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LAUNCH_DATE, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy`,
  description: `Privacy Policy explaining how ${SITE_DOMAIN} handles cookies, analytics, Google AdSense, Amazon affiliate links, and AI chat data.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#18181b] sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-[#71717a]">Last updated: {LAUNCH_DATE}</p>
      <div className="mt-6 space-y-5 text-[15.5px] leading-[1.8] text-[#3f3f46]">
        <p>
          This Privacy Policy describes how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in {LEGAL_OWNER.location} (email:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ), collects, uses, and safeguards information when you visit our website.
        </p>
        <h2 className="pt-2 font-display text-xl font-semibold text-[#18181b]">
          1. Information We Collect
        </h2>
        <p>
          Our interactive Golf Ball Budget Calculator and Ball Matcher run locally inside your web
          browser and do not transmit your personal slider inputs to our servers. When you choose to
          use our optional AI Caddie online chat widget, your submitted messages and an anonymous
          random browser identifier (<code>gbb_visitor_id</code>) are stored securely in our
          database so we can respond to golf equipment inquiries and maintain service quality.
        </p>
        <h2 className="pt-2 font-display text-xl font-semibold text-[#18181b]">
          2. Google AdSense &amp; Third-Party Cookies
        </h2>
        <p>
          We use Google AdSense to display advertisements. Third-party vendors, including Google,
          use cookies to serve ads based on a user&apos;s prior visits to {SITE_DOMAIN} or other
          websites. You may opt out of personalized advertising by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Google Ads Settings
          </a>
          .
        </p>
        <h2 className="pt-2 font-display text-xl font-semibold text-[#18181b]">
          3. Amazon Associates Links
        </h2>
        <p>
          When you click a product button linking to Amazon.com or Amazon.es, Amazon may place a
          cookie on your browser to attribute qualifying referrals. Your browser timezone/language
          is read locally only to route you to the closest Amazon storefront; we never store your
          precise GPS location.
        </p>
        <h2 className="pt-2 font-display text-xl font-semibold text-[#18181b]">
          4. Your Rights &amp; Data Deletion Requests
        </h2>
        <p>
          You may request access to, correction of, or deletion of any message history submitted
          through our chat or contact email by writing to{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
