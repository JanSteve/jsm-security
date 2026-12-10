import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { brandData } from "@/data/brand";

/**
 * Short, solid Footer — JSM Integrated Services
 * Logo, one-line description, contact details, Privacy Policy, Terms of Engagement.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0E1116] text-[#F6F3EE] border-t border-white/10 w-full max-w-full overflow-hidden">
      <div className="max-w-[1180px] w-[92%] mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          {/* Logo & One-Line Description */}
          <div className="space-y-2.5 max-w-md">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 overflow-hidden shrink-0">
                <Image
                  src="/images/jsm_logo_black.png"
                  alt="JSM Integrated Services"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-heading font-medium text-base sm:text-lg text-white">
                JSM Integrated Services
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-[#F6F3EE]/80 leading-relaxed">
              Pan-India senior leadership and retired Defence officer placement for ₹15 LPA to ₹1 Cr roles.
            </p>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 sm:gap-6 text-xs text-[#F6F3EE]/85">
            <a
              href={`tel:${brandData.contact.phone}`}
              className="min-h-[44px] inline-flex items-center gap-2 hover:text-white hover:underline underline-offset-4 transition-colors tabular-nums"
            >
              <Phone size={14} className="text-[#C8553D] shrink-0" aria-hidden="true" />
              <span>{brandData.contact.phoneDisplay}</span>
            </a>
            <a
              href="mailto:contact@jsmintegratedservices.com"
              className="min-h-[44px] inline-flex items-center gap-2 hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              <Mail size={14} className="text-[#C8553D] shrink-0" aria-hidden="true" />
              <span>contact@jsmintegratedservices.com</span>
            </a>
            <span className="inline-flex items-start gap-2 text-[#9CA3AF]">
              <MapPin size={14} className="text-[#C8553D] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Door No. 87, Plot No. 112, Gandhi Nagar, Kottapattu, Tiruchirappalli 620021, Tamil Nadu</span>
            </span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 text-xs text-[#9CA3AF] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p>
            &copy; {currentYear} JSM Integrated Services. Mon–Sat, 9:00 AM–7:00 PM IST.
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/legal/privacy"
              className="min-h-[44px] inline-flex items-center px-2 hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/20" aria-hidden="true">&bull;</span>
            <Link
              href="/legal/terms"
              className="min-h-[44px] inline-flex items-center px-2 hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Terms of Engagement
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
