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
    id: "faq-model",
    question: "How does JSM's engagement model work?",
    answer:
      "JSM works on a pure success-based model with ₹0 upfront retainer. Registration and placement are 100% free for defence personnel and candidates. Corporate commercial terms apply strictly to hiring companies after joining.",
  },
  {
    id: "faq-when-payable",
    question: "When do corporate commercial terms apply?",
    answer:
      "Corporate commercial terms apply strictly to the hiring company only after the placed candidate's joining period is completed.",
  },
  {
    id: "faq-replacement",
    question: "How does the 90-day free replacement guarantee work?",
    answer:
      "If a placed candidate leaves within 90 calendar days of joining, JSM runs a priority replacement search for the role at no extra fee.",
  },
  {
    id: "faq-candidates",
    question: "Do defence personnel or candidates pay anything?",
    answer:
      "No. Registration and placement are 100% free for retired Indian Defence Services officers (Army, Navy, Air Force) and all candidates. Candidates never pay.",
  },
  {
    id: "faq-confidentiality",
    question: "How do blind dossiers, MOUs, and confidentiality work?",
    answer:
      "Candidate profiles are shared first as blind dossiers. Both sides must sign an MOU/agreement so neither party bypasses JSM. Company identity is revealed to the candidate only after the company confirms the blind dossier and signs the MOU; candidate identity is introduced to the company only after the blind dossier is accepted and coordinated interviews through JSM are completed.",
  },
];

export function ExecutiveFAQSection() {
  const [openId, setOpenId] = React.useState<string | null>("faq-model");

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
