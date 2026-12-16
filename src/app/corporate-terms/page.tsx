import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Corporate Fee & Engagement Terms | JSM Integrated Services",
  description:
    "Corporate engagement terms for hiring companies: payable only after candidate joining. 100% free for defence personnel and candidates.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CorporateTermsPage() {
  return (
    <main className="min-h-screen bg-[#F6F3EE] text-[#0E1116] pt-28 pb-20">
      <div className="max-w-[920px] w-[92%] mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-3">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C8553D] block">
            For Hiring Companies Only
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-[#0E1116]">
            Corporate Fee &amp; Commercial Terms
          </h1>
          <p className="text-sm sm:text-base text-[#525866] leading-relaxed max-w-2xl">
            JSM Integrated Services operates on a pure success-based contingency model for formal-sector employers hiring senior leadership (₹15 LPA to ₹1 Cr, Pan-India).
          </p>
        </div>

        <div className="bg-white border border-[#0E1116]/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-[#0E1116]/10 pb-6">
            <div>
              <span className="text-xs font-mono uppercase text-[#525866] block mb-1">
                Upfront Retainer
              </span>
              <span className="font-heading text-2xl font-bold text-[#0E1116]">
                ₹0
              </span>
            </div>
            <div>
              <span className="text-xs font-mono uppercase text-[#525866] block mb-1">
                Who Pays
              </span>
              <span className="font-heading text-2xl font-bold text-[#C8553D]">
                Hiring Company Only
              </span>
            </div>
            <div>
              <span className="text-xs font-mono uppercase text-[#525866] block mb-1">
                When Payable
              </span>
              <span className="font-heading text-2xl font-bold text-[#0E1116]">
                Only After Joining
              </span>
            </div>
          </div>

          <div className="space-y-3 text-sm sm:text-base text-[#374151] leading-relaxed">
            <p>
              <strong>1. Payable Only by the Hiring Company:</strong> Corporate placement fees (+ applicable GST) are payable strictly by the hiring company <strong>only after the candidate&apos;s joining period</strong> (Net 15 credit terms). Exact fee terms are shared directly with hiring companies upon submitting an employer enquiry.
            </p>
            <p>
              <strong>2. Shortlist &amp; Confidentiality:</strong> 3 pre-vetted blind dossiers are delivered within 7 business days. A signed corporate engagement agreement is required before full dossier disclosure or interview scheduling.
            </p>
            <p>
              <strong>3. 90-Day Free Replacement Guarantee:</strong> If a placed candidate leaves within 90 calendar days of joining, JSM runs one priority replacement search for the same role at no extra fee, subject to timely invoice settlement.
            </p>
            <p>
              <strong>4. 12-Month Non-Circumvention:</strong> For 12 months from dossier introduction, the hiring company agrees not to engage the introduced candidate directly or through affiliates without settling the applicable corporate fee.
            </p>
          </div>

          <div className="bg-[#F6F3EE] border border-[#1F4E5F]/20 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-[#1F4E5F]">
            <ShieldCheck className="w-5 h-5 text-[#C8553D] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>100% Free for Defence Personnel &amp; Candidates:</strong> Retired Indian Defence Services officers (Army, Navy, Air Force) and all candidates never pay any registration or placement fee.
            </span>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link
              href="/#enquiry"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0E1116] text-white text-sm font-semibold hover:bg-[#C8553D] transition-colors"
            >
              <span>Submit Corporate Mandate</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/legal/terms"
              className="min-h-[44px] inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#0E1116]/20 text-[#0E1116] text-sm font-medium hover:bg-[#F6F3EE] transition-colors"
            >
              Read Full Terms of Engagement
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
