"use client";

import * as React from "react";
import { MapPin, Factory } from "lucide-react";

interface CorridorItem {
  corridor: string;
  state: string;
  specialization: string;
  activePractice: string;
  keyHubs: string;
}

const CORRIDORS: CorridorItem[] = [
  {
    corridor: "South Zone — Chennai, Bengaluru, Trichy & Coimbatore",
    state: "South India",
    specialization: "Manufacturing, Factories, Aviation, Schools, Colleges, Hospitals & Hotels",
    activePractice: "Plant Head, Head of Operations, Head of Admin, CSO, COO",
    keyHubs: "Chennai · Bengaluru · Tiruchirappalli · Coimbatore · Hosur",
  },
  {
    corridor: "West Zone — Mumbai, Pune, Ahmedabad & Vadodara",
    state: "West India",
    specialization: "Chemical Industries, Manufacturing, Real Estate, Logistics & Hotels",
    activePractice: "Plant Head, Head of Facilities, Head of Logistics, CEO, COO",
    keyHubs: "Mumbai · Pune · Chakan · Ahmedabad · Vadodara",
  },
  {
    corridor: "North Zone — Delhi NCR, Gurugram & Noida",
    state: "North India",
    specialization: "PSUs, Aviation, Real Estate, Hospitals, Schools & Corporate Headquarters",
    activePractice: "Head of Administration, Chief Security Officer, Head of Training, CEO",
    keyHubs: "Delhi · Gurugram · Noida · Manesar · Chandigarh",
  },
  {
    corridor: "East & Central Zones — Kolkata, Bhubaneswar, Indore & Nagpur",
    state: "East & Central India",
    specialization: "Factories, Heavy Industries, Logistics, PSUs, Schools & Colleges",
    activePractice: "Plant Head, Head of Security, Head of Operations, Head of Facilities",
    keyHubs: "Kolkata · Bhubaneswar · Indore · Pithampur · Nagpur",
  },
];

export function IndustrialCorridorMarquee() {
  return (
    <section
      className="py-14 sm:py-20 bg-[#F6F3EE] border-b border-[#0E1116]/10 overflow-hidden w-full max-w-full"
      aria-label="Pan-India Corridors and Practice Footprint"
    >
      <div className="max-w-[1180px] w-[92%] mx-auto px-4 sm:px-6">
        <div className="mb-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#0E1116]/10 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1F4E5F] mb-2 shadow-2xs">
              <Factory className="w-3.5 h-3.5 text-[#C8553D]" />
              <span>Pan-India Practice Footprint</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-heading font-medium text-[#0E1116] tracking-tight">
              Pan-India Coverage: South, North, West &amp; East Zones
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-[#525866] max-w-md text-center sm:text-right">
            Senior leadership and retired Defence officer placements across all four zones of India.
          </p>
        </div>

        {/* Single Non-Duplicated Corridor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CORRIDORS.map((item) => (
            <div
              key={item.corridor}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-[#0E1116]/10 shadow-2xs hover:border-[#1F4E5F]/40 hover:shadow-sm transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#1F4E5F]/10 text-[#1F4E5F]">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{item.state}</span>
                  </span>
                  <span className="text-[11px] font-mono text-[#525866]">Pan-India Mandate</span>
                </div>

                <h4 className="font-heading font-medium text-base sm:text-lg text-[#0E1116] leading-snug mb-2">
                  {item.corridor}
                </h4>

                <p className="text-xs sm:text-sm text-[#525866] leading-relaxed mb-4">
                  {item.specialization}
                </p>
              </div>

              <div className="pt-3 border-t border-[#0E1116]/8 space-y-1.5 text-xs">
                <div className="flex items-start gap-1.5 text-[#0E1116]">
                  <strong className="text-[11px] font-mono text-[#1F4E5F] uppercase shrink-0">Roles:</strong>
                  <span className="text-[#0E1116] leading-relaxed">{item.activePractice}</span>
                </div>
                <div className="text-[11px] font-mono text-[#525866] leading-relaxed">
                  Hubs: {item.keyHubs}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
