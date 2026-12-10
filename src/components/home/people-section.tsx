import React from "react";
import Image from "next/image";

const LEADERSHIP = [
  {
    name: "Sweety J",
    role: "Proprietor & Managing Director",
    line: "Leads client mandates, engagement agreements, and Pan-India placement governance.",
    image: "/images/leadership/sweety-j.jpg",
  },
  {
    name: "Major A. Richard Devadoss (Retd.)",
    role: "Senior Consultant",
    line: "Guides senior leadership vetting and retired Army, Navy, and Air Force officer transitions.",
    image: "/images/leadership/major-ar-devadoss.jpg",
  },
] as const;

export function PeopleSection() {
  return (
    <section
      id="people"
      className="scroll-mt-24 py-14 sm:py-20 bg-white border-b border-[#0E1116]/10"
      aria-labelledby="people-heading"
    >
      <div className="max-w-[1180px] w-[92%] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C8553D] block mb-2">
            People
          </span>
          <h2
            id="people-heading"
            className="font-heading font-medium text-[#0E1116] text-2xl sm:text-3xl md:text-4xl leading-tight"
          >
            Leadership behind JSM Integrated Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEADERSHIP.map((person) => (
            <div
              key={person.name}
              className="flex items-start gap-4 p-6 rounded-2xl bg-[#F6F3EE] border border-[#0E1116]/10"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#0E1116]/10 shrink-0">
                <Image
                  src={person.image}
                  alt={person.name}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-heading font-medium text-lg text-[#0E1116]">
                  {person.name}
                </h3>
                <p className="text-xs font-mono font-semibold text-[#1F4E5F] mb-1.5">
                  {person.role}
                </p>
                <p className="text-xs sm:text-sm text-[#525866] leading-relaxed">
                  {person.line}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
