"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, ArrowRight, Lock, CheckCircle2, Briefcase } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";

interface DossierRole {
  id: string;
  tabLabel: string;
  designation: string;
  compensation: string;
  experience: string;
  sectors: string;
  confidentialId: string;
  highlights: string[];
  status: string;
}

const DOSSIER_PROFILES: DossierRole[] = [
  {
    id: "plant-ops",
    tabLabel: "Plant Head / Ops",
    designation: "Plant Head / Head of Operations",
    compensation: "₹35 LPA – ₹50 LPA",
    experience: "18+ Years Industrial & Operations Leadership",
    sectors: "Manufacturing · Factories · Chemical Industries · Pan-India",
    confidentialId: "SPECIMEN-OPS-01",
    highlights: [
      "Multi-plant production, safety, and operational governance",
      "Cross-functional team management and compliance oversight",
      "Interviews coordinated directly through JSM after signed agreement",
    ],
    status: "Illustrative Specimen",
  },
  {
    id: "defence-cso",
    tabLabel: "CSO / Head of Admin",
    designation: "Chief Security Officer / Head of Administration",
    compensation: "₹25 LPA – ₹45 LPA",
    experience: "20+ Years Retired Indian Defence Services Officer",
    sectors: "Aviation · Logistics · PSUs · Schools, Colleges & Hospitals",
    confidentialId: "SPECIMEN-DEF-02",
    highlights: [
      "Retired Army, Navy, or Air Force officer with 20+ years of service",
      "Facility administration, physical security, and crisis governance",
      "Identity and contact details disclosed only with candidate permission",
    ],
    status: "Illustrative Specimen (20+ Yrs Defence)",
  },
  {
    id: "csuite-coo",
    tabLabel: "COO / CEO",
    designation: "Chief Operating Officer / Chief Executive Officer",
    compensation: "₹50 LPA – ₹1 Cr",
    experience: "20+ Years Executive & P&L Leadership",
    sectors: "Hotels · Real Estate · Manufacturing · Pan-India",
    confidentialId: "SPECIMEN-EXEC-03",
    highlights: [
      "Enterprise-wide operations, commercial strategy, and governance",
      "Multi-zone expansion across South, North, West, and East India",
      "Vetted confidentially with zero upfront retainer commitment",
    ],
    status: "Illustrative Specimen",
  },
];

export function ExecutiveDossierCard() {
  const [activeId, setActiveId] = useState<string>("plant-ops");
  const activeProfile = DOSSIER_PROFILES.find((p) => p.id === activeId) || DOSSIER_PROFILES[0];

  return (
    <div className="w-full max-w-4xl mx-auto my-10 sm:my-14 text-left">
      {/* Outer Card Frame with Architectural Border */}
      <div className="relative rounded-2xl sm:rounded-3xl bg-white border border-[#0E1116]/12 shadow-[0_4px_24px_rgba(14,17,22,0.06)] overflow-hidden">
        <BorderBeam size={260} duration={16} colorFrom="#1F4E5F" colorTo="#C8553D" />

        {/* Top Confidential Header Bar */}
        <div className="px-5 py-3.5 bg-[#0E1116] text-[#F6F3EE] flex flex-wrap items-center justify-between gap-3 text-xs font-mono relative z-10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C8553D]" aria-hidden="true" />
            <span className="font-semibold tracking-wider text-white">ILLUSTRATIVE BLIND DOSSIER SPECIMEN</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <Lock className="w-3.5 h-3.5 text-[#C8553D]" aria-hidden="true" />
            <span>REF: {activeProfile.confidentialId}</span>
          </div>
        </div>

        {/* Static Tab Switcher (User-Controlled) */}
        <div className="p-3 sm:p-4 bg-[#F6F3EE] border-b border-[#0E1116]/10 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto relative z-10">
          {DOSSIER_PROFILES.map((profile) => {
            const isSelected = profile.id === activeId;
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => setActiveId(profile.id)}
                className={`relative px-4 py-2.5 rounded-full text-xs sm:text-sm font-sans font-medium transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E5F] min-h-[44px] ${
                  isSelected
                    ? "bg-white text-[#0E1116] border border-[#0E1116]/12 shadow-xs"
                    : "text-[#525866] hover:text-[#0E1116]"
                }`}
                aria-pressed={isSelected}
              >
                <span className="relative z-10">{profile.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Dossier Body */}
        <div className="p-6 sm:p-8 relative z-10">
          <div className="space-y-6">
            {/* Profile Title & Target Compensation */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#0E1116]/10">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1F4E5F] mb-1">
                  <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{activeProfile.experience}</span>
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-medium text-[#0E1116]">
                  {activeProfile.designation}
                </h3>
                <p className="text-xs sm:text-sm text-[#525866] mt-0.5">
                  {activeProfile.sectors}
                </p>
              </div>

              <div className="sm:text-right shrink-0">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#525866] block">
                  Target Compensation
                </span>
                <div className="font-heading text-2xl sm:text-3xl font-bold text-[#C8553D] tabular-nums">
                  {activeProfile.compensation}
                </div>
                <span className="text-[11px] font-mono text-[#525866]">
                  Per Annum Fixed CTC
                </span>
              </div>
            </div>

            {/* Redacted Identity Security Strip */}
            <div className="p-3 rounded-xl bg-[#F6F3EE] border border-[#0E1116]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-[#0E1116] bg-black/10 px-2 py-0.5 rounded select-none tracking-widest">
                  ███████████████
                </span>
                <span className="text-[#525866]">
                  Name &amp; contact shared only after signed agreement and candidate permission.
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-semibold text-[#1F4E5F] shrink-0">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>{activeProfile.status}</span>
              </span>
            </div>

            {/* Verified Career Highlights */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0E1116] block mb-3">
                Dossier Scope Highlights:
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {activeProfile.highlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#F6F3EE]/60 border border-[#0E1116]/8 text-xs text-[#0E1116] leading-relaxed flex items-start gap-2.5 shadow-2xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1F4E5F] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Banner: Commercial Terms & Direct Request */}
            <div className="pt-4 border-t border-[#0E1116]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="text-xs text-[#525866]">
                <span className="font-semibold text-[#0E1116] block">100% Free for Defence Personnel &amp; Candidates · ₹0 Upfront for Employers</span>
                <span>Blind dossier shared first; identity shared only with candidate permission. 90-day free replacement guarantee.</span>
              </div>

              <Link
                href="#enquiry"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#0E1116] text-[#F6F3EE] text-xs sm:text-sm font-medium hover:bg-[#C8553D] transition-colors min-h-[44px] shadow-xs hover:shadow-md shrink-0"
              >
                <span>Request Candidate Dossier</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
