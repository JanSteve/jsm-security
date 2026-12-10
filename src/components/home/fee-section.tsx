"use client";

import React from "react";
import { FeeCalculator } from "./fee-calculator";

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
            8% to 8.33% of first-year CTC. ₹0 upfront.
          </h2>
          <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
            Paid by the company only; candidates never pay. Invoiced on Day 1 of onboarding, with 15 days to pay (Net 15), and backed by a 90-day free replacement guarantee.
          </p>
        </div>

        <FeeCalculator />
      </div>
    </section>
  );
}
