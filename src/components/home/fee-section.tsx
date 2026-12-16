import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FeeSection() {
  return (
    <section
      id="fee-model"
      className="scroll-mt-24 py-14 sm:py-20 bg-white text-[#0E1116] border-b border-[#0E1116]/10"
      aria-labelledby="fee-model-heading"
    >
      <div className="max-w-[1180px] w-[92%] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C8553D] block mb-2">
            Fee
          </span>
          <h2
            id="fee-model-heading"
            className="font-heading font-medium text-2xl sm:text-3xl md:text-4xl leading-tight mb-3"
          >
            10% of first-year CTC. ₹0 upfront.
          </h2>
          <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
            Paid by the company only after the candidate&apos;s joining period; defence personnel and candidates never pay. Backed by a 90-day free replacement guarantee.
          </p>
        </div>

        <div className="bg-[#F6F3EE] border border-[#0E1116]/10 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 text-xs sm:text-sm text-[#525866]">
            <p className="text-[#0E1116] font-semibold">
              Role Range: ₹15 LPA to ₹1 Cr per annum
            </p>
            <p>
              Corporate fee: <strong className="text-[#C8553D] tabular-nums">10% of first-year CTC + GST</strong> (payable after joining)
            </p>
          </div>

          <Link
            href="#enquiry"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0E1116] text-white text-xs sm:text-sm font-semibold hover:bg-[#C8553D] transition-colors shrink-0"
          >
            <span>Request Corporate Terms</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
