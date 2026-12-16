"use client";

import * as React from "react";
import { Check, X } from "lucide-react";

interface MatrixRow {
  dimension: string;
  retained: string;
  jobPortals: string;
  jsm: string;
}

const COMPARISON_ROWS: MatrixRow[] = [
  {
    dimension: "Upfront Cost",
    retained: "Often requires a 25%–33% non-refundable advance retainer",
    jobPortals: "Typically requires an upfront subscription fee",
    jsm: "₹0 upfront retainer",
  },
  {
    dimension: "Shortlist Delivery",
    retained: "Typically 60 to 90 days",
    jobPortals: "May produce high-volume, unfiltered resumes",
    jsm: "3 pre-vetted blind dossiers in 7 business days",
  },
  {
    dimension: "Commercial Terms",
    retained: "Often requires milestone billing before final joining",
    jobPortals: "Typically offers no placement outcome guarantee",
    jsm: "Free for candidates; company-paid success fee after joining",
  },
  {
    dimension: "Replacement & Privacy",
    retained: "May involve public outreach; warranty terms vary",
    jobPortals: "Uses public job posts; typically no replacement cover",
    jsm: "Blind dossier first; 90-day free replacement guarantee",
  },
];

export function ModelComparisonMatrix() {
  return (
    <section
      id="why-jsm"
      className="scroll-mt-24 py-14 sm:py-20 bg-[#F6F3EE] border-b border-[#0E1116]/10 overflow-hidden w-full max-w-full"
      aria-labelledby="comparison-heading"
    >
      <div className="max-w-[1180px] w-[92%] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C8553D] block mb-2">
            Why JSM
          </span>
          <h2
            id="comparison-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-heading font-medium tracking-tight text-[#0E1116] leading-tight"
          >
            Pure contingency vs. retained search and job portals
          </h2>
        </div>

        {/* Desktop / Tablet Matrix Table */}
        <div className="hidden md:block rounded-2xl bg-white border border-[#0E1116]/10 shadow-2xs overflow-hidden">
          <div className="grid grid-cols-12 bg-[#F6F3EE] border-b border-[#0E1116]/10 text-xs font-mono font-semibold uppercase tracking-wider text-[#525866]">
            <div className="col-span-3 p-4 border-r border-[#0E1116]/10">Criteria</div>
            <div className="col-span-3 p-4 border-r border-[#0E1116]/10">Retained Search</div>
            <div className="col-span-3 p-4 border-r border-[#0E1116]/10">Job Portals</div>
            <div className="col-span-3 p-4 bg-[#1F4E5F]/8 text-[#1F4E5F] font-bold">JSM Pure Contingency</div>
          </div>

          <div className="divide-y divide-[#0E1116]/10">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.dimension} className="grid grid-cols-12 text-xs sm:text-sm">
                <div className="col-span-3 p-4 border-r border-[#0E1116]/10 font-heading font-medium text-[#0E1116]">
                  {row.dimension}
                </div>
                <div className="col-span-3 p-4 border-r border-[#0E1116]/10 flex items-start gap-2 text-[#525866]">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{row.retained}</span>
                </div>
                <div className="col-span-3 p-4 border-r border-[#0E1116]/10 flex items-start gap-2 text-[#525866]">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{row.jobPortals}</span>
                </div>
                <div className="col-span-3 p-4 bg-[#1F4E5F]/5 flex items-start gap-2 text-[#0E1116] font-medium">
                  <Check className="w-4 h-4 text-[#1F4E5F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{row.jsm}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden space-y-3">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.dimension}
              className="bg-white rounded-2xl border border-[#0E1116]/10 p-4 space-y-2.5 text-xs"
            >
              <h3 className="font-heading font-medium text-base text-[#0E1116]">
                {row.dimension}
              </h3>
              <div className="bg-[#1F4E5F]/8 p-3 rounded-xl flex items-start gap-2 text-[#0E1116] font-medium">
                <Check className="w-4 h-4 text-[#1F4E5F] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong>JSM:</strong> {row.jsm}</span>
              </div>
              <div className="text-[#525866] space-y-1 pt-1">
                <div><strong>Retained:</strong> {row.retained}</div>
                <div><strong>Portals:</strong> {row.jobPortals}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
