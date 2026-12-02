import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 space-y-5 max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
      <p className="text-sm text-slate-500">
        Last updated: {new Date().getFullYear()}
      </p>

      <p className="text-slate-700 leading-relaxed">
        At {SITE_CONFIG.name}, accessible from {SITE_CONFIG.url}, one of our
        main priorities is the privacy of our visitors. This Privacy Policy
        document outlines the types of information that are collected and
        recorded by {SITE_CONFIG.name} and how we use it.
      </p>

      <h2 className="text-xl font-bold text-slate-900 pt-2">
        Log Files &amp; Cookies
      </h2>
      <p className="text-slate-700 leading-relaxed">
        Like most websites, {SITE_CONFIG.name} uses standard log files and
        cookies to analyze trends, administer the site, and improve user
        experience. These files do not contain personally identifiable
        information.
      </p>

      <h2 className="text-xl font-bold text-slate-900 pt-2">
        Google AdSense &amp; Third-Party Advertising
      </h2>
      <p className="text-slate-700 leading-relaxed">
        Third-party ad servers or ad networks, including Google AdSense, use
        cookies, JavaScript, or web beacons in their respective advertisements
        and links that appear on {SITE_CONFIG.name}. Google&apos;s use of
        advertising cookies enables it and its partners to serve ads to users
        based on their visit to this site or other sites on the Internet. Users
        may opt out of personalized advertising by visiting Google Ads Settings.
      </p>

      <h2 className="text-xl font-bold text-slate-900 pt-2">
        Amazon Affiliate Program
      </h2>
      <p className="text-slate-700 leading-relaxed">
        {SITE_CONFIG.name} is a participant in the Amazon Services LLC
        Associates Program, an affiliate advertising program designed to provide
        a means for sites to earn advertising fees by advertising and linking to
        Amazon.com.
      </p>

      <h2 className="text-xl font-bold text-slate-900 pt-2">Contact Us</h2>
      <p className="text-slate-700 leading-relaxed">
        If you have any questions about this Privacy Policy, you can contact us
        at <strong>{SITE_CONFIG.contactEmail}</strong>.
      </p>
    </article>
  );
}
