import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: `Affiliate Disclosure for ${SITE_CONFIG.name}.`,
};

export default function AffiliateDisclosurePage() {
  return (
    <article className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 space-y-5 max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold text-slate-900">
        Affiliate Disclosure
      </h1>
      <p className="text-sm text-slate-500">
        Last updated: {new Date().getFullYear()}
      </p>

      <p className="text-slate-700 leading-relaxed">
        <strong>
          As an Amazon Associate I earn from qualifying purchases.
        </strong>
      </p>

      <p className="text-slate-700 leading-relaxed">
        {SITE_CONFIG.name} ({SITE_CONFIG.url}) participates in the Amazon
        Services LLC Associates Program, an affiliate advertising program
        designed to provide a means for websites to earn advertising fees by
        advertising and linking to Amazon.com.
      </p>

      <p className="text-slate-700 leading-relaxed">
        When you click on product links (such as motor oil or oil filters) on
        this site and make a purchase on Amazon, we may receive a small
        commission at <strong>no extra cost to you</strong>. This helps support
        the maintenance and expansion of our free vehicle specifications
        database.
      </p>

      <h2 className="text-xl font-bold text-slate-900 pt-2">Contact</h2>
      <p className="text-slate-700 leading-relaxed">
        If you have any questions about our affiliate relationships, please
        contact us at <strong>{SITE_CONFIG.contactEmail}</strong>.
      </p>
    </article>
  );
}
