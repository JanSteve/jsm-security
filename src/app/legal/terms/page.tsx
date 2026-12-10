import Link from "next/link";
import { brandData } from "@/data/brand";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Terms of Engagement",
  description: "Plain-English Terms of Engagement for executive recruitment and senior talent mediation with JSM Integrated Services.",
  path: "/legal/terms",
});

export default function TermsOfEngagementPage() {
  return (
    <main className="min-h-screen bg-[#F6F3EE] text-[#0E1116] pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto bg-white border border-[#0E1116]/10 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-2xs">
        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1F4E5F] block mb-2">
          {brandData.name}
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-medium text-[#0E1116] mb-3 tracking-tight">
          Terms of Engagement
        </h1>
        <p className="text-xs font-mono text-[#525866] mb-8 pb-4 border-b border-[#0E1116]/10">
          Contingency Executive Search &amp; Talent Mediation &bull; Pan-India
        </p>

        <div className="space-y-6 text-sm sm:text-base text-[#4A5568] leading-relaxed">
          <p>
            These Terms of Engagement set out the standard commercial terms under which <strong>JSM Integrated Services</strong> mediates senior leadership placements (₹15 LPA to ₹1 Cr per annum) across India, including retired Indian Defence Services officers (Army, Navy, and Air Force).
          </p>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              1. Company Pays the Fee — Candidates Never Pay
            </h2>
            <p>
              Our placement fee is <strong>8% to 8.33% of the placed candidate&apos;s first-year CTC</strong>, payable strictly by the hiring company. Candidate registration is free, and candidates are never charged any fee or commission.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              2. Signed Agreement &amp; Blind Dossiers
            </h2>
            <p>
              JSM operates with a <strong>₹0 upfront retainer</strong> and delivers 3 pre-vetted blind dossiers in 7 business days. A signed client engagement agreement is required before full dossier disclosure or interview scheduling. Candidate names and contact details are shared only after the agreement is signed and with the candidate&apos;s permission. All interviews are coordinated through JSM.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              3. Day 1 Invoicing &amp; Net 15 Payment Terms
            </h2>
            <p>
              The placement fee is <strong>invoiced on Day 1 of candidate onboarding, with 15 days to pay (Net 15)</strong>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              4. 90-Day Free Replacement Guarantee
            </h2>
            <p>
              Every placement is backed by a <strong>90-day free replacement guarantee</strong>. If a placed candidate leaves within 90 calendar days of joining, JSM will conduct a replacement search for the same role at no additional fee.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              5. 12-Month Non-Circumvention
            </h2>
            <p>
              For a period of <strong>12 months</strong> from the date JSM introduces a candidate (whether by blind dossier or disclosed profile), the client company agrees not to bypass JSM by hiring, contracting, or engaging that candidate directly or through an affiliate without settling the applicable placement fee.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              6. Governing Jurisdiction &amp; Contact
            </h2>
            <p>
              These terms are governed by the laws of India, subject to the jurisdiction of courts in Tiruchirappalli, Tamil Nadu.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-[#0E1116]">
              <li><strong>Proprietor &amp; Managing Director:</strong> Sweety J</li>
              <li><strong>Senior Consultant:</strong> Major A. Richard Devadoss (Retd.)</li>
              <li><strong>Email:</strong> contact@jsmintegratedservices.com</li>
              <li><strong>Phone:</strong> +91 90808 63448 (Mon–Sat, 9:00 AM–7:00 PM IST)</li>
              <li><strong>Registered Office:</strong> Door No. 87, Plot No. 112, Gandhi Nagar, Kottapattu, Tiruchirappalli 620021, Tamil Nadu</li>
            </ul>
          </section>
        </div>

        <div className="mt-10 pt-6 border-t border-[#0E1116]/10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#0E1116] text-white text-xs sm:text-sm font-medium hover:bg-[#C8553D] transition-colors min-h-[44px]"
          >
            Back to Home
          </Link>
          <Link
            href="/legal/privacy"
            className="text-xs sm:text-sm font-semibold text-[#1F4E5F] hover:underline"
          >
            Read Privacy Policy &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
