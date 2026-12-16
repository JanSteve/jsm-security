import React from "react";
import { Building2, Briefcase, MapPin } from "lucide-react";

const SECTORS = [
  "Schools",
  "Colleges",
  "Hospitals",
  "Hotels",
  "Manufacturing Industries",
  "Chemical Industries",
  "Logistics",
  "Aviation",
  "Real Estate",
  "PSUs",
  "Other Formal Sectors",
] as const;

const ROLES = [
  "Plant Head",
  "Head of Operations",
  "Head of Administration",
  "Head of Facilities",
  "Chief Security Officer",
  "Head of Security",
  "Head of Logistics",
  "Head of Training",
  "COO",
  "CEO",
  "Other Senior Leadership Roles",
] as const;

const ZONES = [
  { zone: "South", detail: "Tamil Nadu, Karnataka, Andhra Pradesh, Telangana, Kerala" },
  { zone: "North", detail: "Delhi NCR, Haryana, Uttar Pradesh, Punjab, Rajasthan, Uttarakhand, Himachal Pradesh, J&K" },
  { zone: "West", detail: "Maharashtra, Gujarat, Goa" },
  { zone: "East", detail: "West Bengal, Odisha, Jharkhand, Bihar" },
  { zone: "Central", detail: "Madhya Pradesh, Chhattisgarh" },
  { zone: "North-East", detail: "Assam, Meghalaya, Tripura, Sikkim, and sister states" },
] as const;

export function WhoWeHelpSection() {
  return (
    <section
      id="who-we-help"
      className="scroll-mt-24 py-14 sm:py-20 bg-white border-b border-[#0E1116]/10"
      aria-labelledby="who-we-help-heading"
    >
      <div className="max-w-[1180px] w-[92%] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C8553D] block mb-2">
            Who We Help
          </span>
          <h2
            id="who-we-help-heading"
            className="font-heading font-bold text-[#0E1116] text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight mb-3"
          >
            Sectors, senior roles, and Pan-India coverage
          </h2>
          <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
            Headquartered in Tiruchirappalli and operating Pan-India, we connect private and government/PSU organisations with senior &amp; junior leadership talent and retired Army, Navy, and Air Force officers (20+ years of service).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sectors */}
          <div className="p-6 rounded-2xl bg-[#F6F3EE] border border-[#0E1116]/10">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#1F4E5F] mb-4">
              <Building2 className="w-4 h-4 text-[#C8553D]" aria-hidden="true" />
              <span>Sectors Served</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SECTORS.map((sector) => (
                <span
                  key={sector}
                  className="px-3 py-1 rounded-full bg-white border border-[#0E1116]/10 text-xs font-medium text-[#0E1116]"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>

          {/* Roles */}
          <div className="p-6 rounded-2xl bg-[#F6F3EE] border border-[#0E1116]/10">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#1F4E5F] mb-4">
              <Briefcase className="w-4 h-4 text-[#C8553D]" aria-hidden="true" />
              <span>Senior Roles Placed</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {ROLES.map((role) => (
                <span
                  key={role}
                  className="px-3 py-1 rounded-full bg-white border border-[#0E1116]/10 text-xs font-medium text-[#0E1116]"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Pan-India Coverage */}
          <div className="p-6 rounded-2xl bg-[#F6F3EE] border border-[#0E1116]/10">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#1F4E5F] mb-4">
              <MapPin className="w-4 h-4 text-[#C8553D]" aria-hidden="true" />
              <span>Key Coverage Areas (Pan-India)</span>
            </div>
            <div className="space-y-3">
              {ZONES.map((item) => (
                <div key={item.zone} className="text-xs leading-relaxed">
                  <span className="font-semibold text-[#0E1116]">{item.zone} Zone: </span>
                  <span className="text-[#525866]">{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
