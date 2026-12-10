"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, ShieldCheck } from "lucide-react";
import { DotPattern } from "@/components/ui/dot-pattern";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { ExecutiveDossierCard } from "./executive-dossier-card";

const HERO_FACTS = [
  { label: "Upfront Retainer", value: "₹0" },
  { label: "Shortlist Delivery", value: "3 Blind Dossiers in 7 Business Days" },
  { label: "Company-Paid Fee", value: "8% to 8.33% CTC" },
  { label: "Replacement", value: "90-Day Free" },
] as const;

export function HeroSection() {
  return (
    <section
      className="relative pt-24 pb-12 sm:pt-32 sm:pb-16 bg-[#F6F3EE] overflow-x-hidden w-full max-w-full border-b border-[#0E1116]/10"
      aria-label="Executive Talent Acquisition Overview"
    >
      <DotPattern
        width={24}
        height={24}
        cx={1.5}
        cy={1.5}
        cr={1}
        className="[mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_75%)] opacity-70"
      />

      <div className="max-w-[1180px] w-[92%] mx-auto text-center px-4 sm:px-6 relative z-10">
        {/* 1. Headline */}
        <h1 className="font-heading font-medium text-[#0E1116] text-[clamp(2.1rem,4vw+0.75rem,3.65rem)] leading-[1.1] tracking-[-0.035em] max-w-4xl mx-auto text-balance mb-5">
          Senior Leadership Hiring for ₹15 LPA to ₹1 Cr Roles, Pan-India
        </h1>

        {/* 2. One Short Paragraph */}
        <p className="font-sans text-base sm:text-lg text-[#525866] max-w-2xl mx-auto text-pretty leading-relaxed mb-7">
          JSM Integrated Services connects formal-sector employers across India with senior corporate leaders and retired Indian Defence Services officers (25+ years of service).
        </p>

        {/* 3. Four Facts Only (Static, Immediate) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-7">
          {HERO_FACTS.map((fact) => (
            <div
              key={fact.label}
              className="bg-white border border-[#0E1116]/10 rounded-xl p-3.5 shadow-2xs text-center"
            >
              <span className="block font-heading font-bold text-base sm:text-lg text-[#0E1116] tabular-nums">
                {fact.value}
              </span>
              <span className="block text-[11px] font-sans text-[#525866] mt-0.5">
                {fact.label}
              </span>
            </div>
          ))}
        </div>

        {/* 4. Candidate Line */}
        <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#1F4E5F] bg-white border border-[#1F4E5F]/20 rounded-full px-4 py-1.5 mb-8">
          <ShieldCheck className="w-4 h-4 text-[#C8553D] shrink-0" aria-hidden="true" />
          <span>For retired Army, Navy and Air Force officers. Registration is free. Candidates never pay.</span>
        </p>

        {/* 5. CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10">
          <Link href="#enquiry" className="w-full sm:w-auto block">
            <ShimmerButton className="w-full sm:w-auto gap-2 px-7 py-3.5 text-sm sm:text-base font-medium shadow-sm">
              <span>Hire Senior Talent</span>
              <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
            </ShimmerButton>
          </Link>
          <Link
            href="#fee-model"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#0E1116] border border-[#0E1116]/20 font-medium text-sm sm:text-base hover:bg-[#F6F3EE] hover:border-[#0E1116]/40 transition-colors min-h-[44px]"
          >
            <Calculator className="w-4 h-4 text-[#C8553D]" aria-hidden="true" />
            <span>Fee Simulator</span>
          </Link>
          <Link
            href="#enquiry"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-[#1F4E5F] font-semibold text-sm sm:text-base hover:text-[#0E1116] transition-colors min-h-[44px] underline underline-offset-4 decoration-[#1F4E5F]/30"
          >
            <span>Submit Candidate Profile</span>
          </Link>
        </div>

        {/* 6. Static Blind Dossier Specimen */}
        <ExecutiveDossierCard />
      </div>
    </section>
  );
}
