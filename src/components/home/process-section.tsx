import React from "react";
import Image from "next/image";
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
    title: "Blind Dossier & Mutual MOU",
    description:
      "We deliver 3 pre-vetted blind dossiers in 7 business days. Company details are shared with candidates only after the company confirms the blind dossier and signs the MOU; candidate identity is shared with the company only after the blind dossier is accepted and mutual MOUs are signed.",
    icon: FileText,
  },
  {
    step: "03",
    title: "Coordinated Interviews & Final Selection",
    description:
      "All interviews go strictly through JSM, with initial screening conducted on behalf of the company. After final interviews conclude through us and mutual MOUs are in place to prevent bypassing, formal introduction proceeds. Placement is 100% free for defence personnel and candidates.",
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C8553D] block mb-2">
              How It Works
            </span>
            <h2
              id="process-heading"
              className="font-heading font-bold text-[#0E1116] text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight mb-3"
            >
              Three clear stages from brief to selection
            </h2>
            <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
              We act strictly as a bridge between hiring companies and senior candidates across India.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#0E1116]/10 bg-white shadow-2xs">
              <Image
                src="/images/leadership-bridge.jpg"
                alt="Minimalist editorial illustration of a bridge connecting Defence leadership and corporate enterprise"
                width={960}
                height={540}
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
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
                      Stage {item.step}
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
              Candidates who want structured corporate readiness before interviews can opt for our paid package: <strong>3 rounds of mock interviews</strong>, <strong>resume building</strong>, and <strong>demo company walkthroughs</strong> (how companies work, role expectations, and interview prep) to explore civilian leadership roles.
            </p>
          </div>
        </div>
        {/* Bridge Role & No-Job-Guarantee Disclaimer */}
        <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#1F4E5F]/6 border border-[#1F4E5F]/20 text-xs sm:text-sm text-[#374151] leading-relaxed">
          <strong className="text-[#0E1116]">Bridging Source &amp; Non-Guarantee Disclaimer:</strong> JSM Integrated Services acts strictly as a <strong>bridging source</strong> between hiring companies and candidates so both sides cross through us. Submitting a form, completing mock interviews or resume building, or attending company interviews does <strong>not</strong> guarantee a job offer to any candidate or a confirmed hire to any employer.
        </div>
      </div>
    </section>
  );
}
