import React from "react";
import { Target, FileText, ShieldCheck } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "15-Minute Calibration",
    description:
      "We align on role scope, reporting lines, location, and CTC band (₹15 LPA to ₹1 Cr), with a signed agreement before any dossier or interview.",
    icon: Target,
  },
  {
    step: "02",
    title: "Blind Mapping & 3 Dossiers in 7 Days",
    description:
      "We source senior leaders and retired Defence officers Pan-India and deliver 3 pre-vetted blind dossiers in 7 business days. Candidate identity is shared only with permission.",
    icon: FileText,
  },
  {
    step: "03",
    title: "Interview, Joining & Post-Joining Support",
    description:
      "All interviews are coordinated through JSM. Placement is 100% free for defence personnel and candidates; corporate commercial terms apply strictly to hiring companies after joining, backed by a 90-day free replacement guarantee.",
    icon: ShieldCheck,
  },
] as const;

export function ProcessSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 py-14 sm:py-20 bg-[#F6F3EE] border-b border-[#0E1116]/10"
      aria-labelledby="process-heading"
    >
      <div className="max-w-[1180px] w-[92%] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C8553D] block mb-2">
            How It Works
          </span>
          <h2
            id="process-heading"
            className="font-heading font-medium text-[#0E1116] text-2xl sm:text-3xl md:text-4xl leading-tight mb-3"
          >
            Three clear steps from brief to onboarding
          </h2>
          <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
            A signed engagement agreement is required before dossier sharing or interviews, including a 12-month non-circumvention clause.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white border border-[#0E1116]/10 rounded-2xl p-6 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#1F4E5F] text-white">
                      Step {item.step}
                    </span>
                    <Icon className="w-5 h-5 text-[#C8553D]" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg sm:text-xl font-medium text-[#0E1116] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525866] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Candidate Pathways: Free Direct Interviews & Optional Paid Preparation Module */}
        <div className="mt-8 bg-white border border-[#0E1116]/10 rounded-2xl p-6 sm:p-8 shadow-2xs grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1F4E5F] block">
              For Defence Personnel &amp; Candidates · 100% Free
            </span>
            <h3 className="font-heading text-lg sm:text-xl font-medium text-[#0E1116]">
              Direct Interviews &amp; Placement Are Always Free
            </h3>
            <p className="text-xs sm:text-sm text-[#525866] leading-relaxed">
              Registration and placement are completely free for retired Indian Defence Services personnel and all candidates. All interviews—whether direct or prepared—go through JSM, and we also conduct initial screening interviews on behalf of the hiring company.
            </p>
          </div>

          <div className="space-y-2 md:border-l md:border-[#0E1116]/10 md:pl-6">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C8553D] block">
              Optional Paid Preparation Module
            </span>
            <h3 className="font-heading text-lg sm:text-xl font-medium text-[#0E1116]">
              3-Round Mock Interview &amp; Resume Package
            </h3>
            <p className="text-xs sm:text-sm text-[#525866] leading-relaxed">
              Candidates who want structured corporate readiness before interviews can opt for our paid preparation package: <strong>3 rounds of mock interviews</strong> (how target companies work, role expectations, and interview prep) plus <strong>executive resume &amp; profile packaging</strong> to explore civilian leadership roles.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
