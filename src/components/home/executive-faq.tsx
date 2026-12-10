"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: "faq-fee",
    question: "What is JSM's placement fee?",
    answer:
      "Our fee is 8% to 8.33% of the placed candidate's first-year CTC, paid by the hiring company only, with ₹0 upfront retainer.",
  },
  {
    id: "faq-invoice",
    question: "When is the invoice raised and due?",
    answer:
      "The invoice is raised on Day 1 of candidate onboarding, with 15 days to pay (Net 15).",
  },
  {
    id: "faq-replacement",
    question: "How does the 90-day free replacement guarantee work?",
    answer:
      "If a placed candidate leaves within 90 calendar days of joining, JSM runs a priority replacement search for the role at no extra fee.",
  },
  {
    id: "faq-candidates",
    question: "Do candidates pay anything to register or get placed?",
    answer:
      "No. Candidate registration is free, and candidates never pay. The fee is paid by the company only.",
  },
  {
    id: "faq-confidentiality",
    question: "How do blind dossiers and confidentiality work?",
    answer:
      "Candidate profiles are shared first as blind dossiers. A signed client agreement is required before dossier sharing or interviews, and a candidate's name and contact details are shared only with their permission.",
  },
];

export function ExecutiveFAQSection() {
  const [openId, setOpenId] = React.useState<string | null>("faq-fee");

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-14 sm:py-20 bg-[#F6F3EE] border-b border-[#0E1116]/10 overflow-hidden w-full max-w-full"
      aria-labelledby="faq-section-heading"
    >
      <div className="max-w-[960px] w-[92%] mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C8553D] block mb-2">
            FAQ
          </span>
          <h2
            id="faq-section-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-heading font-medium tracking-tight text-[#0E1116] leading-tight"
          >
            Common questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={cn(
                  "rounded-2xl border bg-white transition-colors overflow-hidden",
                  isOpen ? "border-[#1F4E5F]/40 shadow-2xs" : "border-[#0E1116]/10"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 min-h-[52px]"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  <h3 className="font-heading font-medium text-base sm:text-lg text-[#0E1116]">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-[#525866] shrink-0 transition-transform duration-200",
                      isOpen && "rotate-180 text-[#1F4E5F]"
                    )}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${faq.id}`}
                    className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 text-xs sm:text-sm text-[#525866] leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
