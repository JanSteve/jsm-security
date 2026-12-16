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
              1. Company Pays the Fee — Defence Personnel &amp; Candidates Never Pay
            </h2>
            <p>
              Corporate placement fees are payable strictly by the hiring company only after the candidate&apos;s joining period, with exact fee schedules disclosed to hiring companies upon submitting an employer enquiry. Registration and placement for retired Indian Defence Services personnel and all candidates are <strong>100% free</strong>—candidates never pay any fee or commission for job placement.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              2. Signed Mutual MOU &amp; Blind Dossiers
            </h2>
            <p>
              JSM operates with a <strong>₹0 upfront retainer</strong> and delivers 3 pre-vetted blind dossiers in 7 business days. A <strong>signed MOU / agreement is required from both sides</strong> (the hiring company and the candidate) to prevent bypassing. The hiring company&apos;s identity is revealed to a candidate only after the company confirms the blind dossier and signs the MOU. Likewise, a candidate&apos;s full identity and contact details are introduced to the company only after the blind dossier is accepted, coordinated interviews through JSM are completed, and mutual MOUs are signed.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              3. Post-Joining Invoicing, GST &amp; Late Payment
            </h2>
            <p>
              The corporate placement fee is <strong>invoiced only after the candidate&apos;s joining period, with 15 days to pay (Net 15)</strong>. Goods and Services Tax (<strong>GST</strong>) is payable in addition to the placement fee at the applicable statutory rate. If an invoice remains unpaid beyond Net 15, JSM may charge applicable overdue interest and suspend active searches or replacement coverage until the overdue balance is cleared.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              4. 90-Day Free Replacement Guarantee (Conditions &amp; Exclusions)
            </h2>
            <p>
              If a placed candidate voluntarily resigns or is terminated for performance reasons within <strong>90 calendar days</strong> of joining, JSM will run one priority replacement search for the same role at no extra fee (no cash refund applies). This guarantee is valid provided the client&apos;s placement invoice was paid within Net 15 and the exit is not due to redundancy, restructuring, role/location change, non-payment of salary, or breach of employment terms by the client.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              5. 12-Month Non-Circumvention (Anti-Bypass)
            </h2>
            <p>
              Under the mutual MOU, for a period of <strong>12 months</strong> from the date JSM introduces a candidate or company, neither the client company nor the candidate may bypass JSM by engaging, hiring, or contracting directly or through affiliates outside JSM&apos;s bridge without settling applicable commercial terms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              6. Bridging Source Only — No Guarantee of Job or Placement
            </h2>
            <p>
              JSM Integrated Services acts strictly as a <strong>bridging source</strong> connecting hiring companies and candidates so both sides cross through us. Submitting an enquiry or profile, participating in mock interviews, resume building, or demo company sessions, or attending company interviews <strong>does not guarantee a job offer to any candidate or a confirmed hire to any employer</strong>. Both parties independently make final selection and joining decisions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              7. Governing Jurisdiction &amp; Contact
            </h2>
            <p>
              These terms are governed by the laws of India, subject to the jurisdiction of courts in Tiruchirappalli, Tamil Nadu.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-[#0E1116]">
              <li><strong>Proprietor:</strong> Sweety J</li>
              <li><strong>Consultant:</strong> Major A. Richard Devadoss (Retd.)</li>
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
