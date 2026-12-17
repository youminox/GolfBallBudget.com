import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Legal Notice & Contact`,
  description: `Official owner details, legal notice, and contact email for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Legal Notice & Contact" }]} />
      <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#18181b] sm:text-4xl">
        Legal Notice &amp; Contact
      </h1>
      <div className="mt-6 space-y-6 text-[15.5px] leading-[1.8] text-[#3f3f46]">
        <p>
          Have a question about our golf ball budget calculator, spotted a specification update on
          a new release, or need to reach the publisher regarding legal or privacy matters?
        </p>

        <div className="teeshift-card p-6">
          <h2 className="font-display text-lg font-semibold text-[#18181b]">
            Site Owner &amp; Publisher Details
          </h2>
          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <dt className="w-36 font-semibold text-[#71717a]">Website:</dt>
              <dd className="font-medium text-[#18181b]">{SITE_DOMAIN}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <dt className="w-36 font-semibold text-[#71717a]">Owner:</dt>
              <dd className="font-medium text-[#18181b]">{LEGAL_OWNER.name}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <dt className="w-36 font-semibold text-[#71717a]">Domicile:</dt>
              <dd className="font-medium text-[#18181b]">{LEGAL_OWNER.location}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <dt className="w-36 font-semibold text-[#71717a]">Email:</dt>
              <dd>
                <a
                  href={`mailto:${LEGAL_OWNER.email}`}
                  className="font-semibold text-[#5f733a] underline"
                >
                  {LEGAL_OWNER.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <p className="text-sm text-[#52525b]">
          For quick golf ball fitting or equipment comparison questions, you can also click the{" "}
          <strong>Ask AI Caddie</strong> button at the bottom-right corner of any page for an
          instant response.
        </p>
      </div>
    </div>
  );
}
