import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for ${SITE_CONFIG.name}.`,
};

export default function TermsPage() {
  return (
    <article className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 space-y-5 max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold text-slate-900">Terms of Use</h1>
      <p className="text-sm text-slate-500">
        Last updated: {new Date().getFullYear()}
      </p>

      <p className="text-slate-700 leading-relaxed">
        By accessing and using {SITE_CONFIG.name} ({SITE_CONFIG.url}), you
        accept and agree to be bound by the terms and provisions of this
        agreement.
      </p>

      <h2 className="text-xl font-bold text-slate-900 pt-2">
        Informational Purposes Only
      </h2>
      <p className="text-slate-700 leading-relaxed">
        All motor oil specifications, capacities, filter part numbers, and
        torque values published on {SITE_CONFIG.name} are provided for general
        informational purposes only. Always consult your vehicle&apos;s official
        owner&apos;s manual or a certified mechanic before performing
        maintenance.
      </p>

      <h2 className="text-xl font-bold text-slate-900 pt-2">
        Limitation of Liability
      </h2>
      <p className="text-slate-700 leading-relaxed">
        {SITE_CONFIG.name} shall not be held liable for any mechanical damage,
        injury, or loss resulting from the use of information found on this
        website.
      </p>

      <h2 className="text-xl font-bold text-slate-900 pt-2">Contact</h2>
      <p className="text-slate-700 leading-relaxed">
        Questions regarding these Terms of Use may be directed to{" "}
        <strong>{SITE_CONFIG.contactEmail}</strong>.
      </p>
    </article>
  );
}
