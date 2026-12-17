import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { brandData } from "@/data/brand";

import { HeroSection } from "@/components/home/hero-section";
import { WhoWeHelpSection } from "@/components/home/who-we-help-section";
import { ProcessSection } from "@/components/home/process-section";
import { QuickContactCookie } from "@/components/home/quick-contact-cookie";

const ModelComparisonMatrix = dynamic(
  () => import("@/components/home/model-comparison-matrix").then((mod) => mod.ModelComparisonMatrix),
  {
    loading: () => (
      <div
        className="py-16 bg-[#F6F3EE] border-b border-[#0E1116]/10 min-h-[360px] flex items-center justify-center"
        aria-busy="true"
        aria-label="Loading comparison table"
      >
        <div className="w-8 h-8 rounded-full border-2 border-[#1F4E5F] border-t-transparent animate-spin" />
      </div>
    ),
  }
);

import { PeopleSection } from "@/components/home/people-section";

const ExecutiveFAQSection = dynamic(
  () => import("@/components/home/executive-faq").then((mod) => mod.ExecutiveFAQSection),
  {
    loading: () => (
      <div
        className="py-16 bg-[#F6F3EE] border-b border-[#0E1116]/10 min-h-[360px] flex items-center justify-center"
        aria-busy="true"
        aria-label="Loading FAQ"
      >
        <div className="w-8 h-8 rounded-full border-2 border-[#1F4E5F] border-t-transparent animate-spin" />
      </div>
    ),
  }
);

const EnquiryForm = dynamic(
  () => import("@/components/home/enquiry-form").then((mod) => mod.EnquiryForm),
  {
    loading: () => (
      <div
        className="min-h-[420px] bg-white border border-[#0E1116]/10 rounded-2xl p-6 sm:p-8 flex items-center justify-center"
        aria-busy="true"
        aria-label="Loading enquiry form"
      >
        <div className="w-8 h-8 rounded-full border-2 border-[#1F4E5F] border-t-transparent animate-spin" />
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: "JSM Integrated Services | Senior & Junior Leadership Hiring, Pan-India",
  description:
    "Pan-India senior and junior leadership hiring across private and government/PSU sectors, including retired Indian Army, Navy, and Air Force officers (20+ years of service). Registration and placement are 100% free for defence personnel and candidates.",
  alternates: {
    canonical: brandData.domain,
  },
  openGraph: {
    title: "JSM Integrated Services | Senior & Junior Leadership Hiring, Pan-India",
    description:
      "Pan-India senior and junior leadership & retired Defence officer placement across private and government/PSU sectors. 100% free for candidates and defence personnel.",
    url: brandData.domain,
    siteName: brandData.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${brandData.domain}/images/jsm_logo_black.png`,
        width: 1200,
        height: 630,
        alt: "JSM Integrated Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JSM Integrated Services | Senior & Junior Leadership Hiring, Pan-India",
    description:
      "Pan-India senior and junior leadership & retired Defence officer placement. 100% free for defence personnel and candidates.",
    images: [`${brandData.domain}/images/jsm_logo_black.png`],
  },
};

function generateStructuredData() {
  const domain = brandData.domain;
  const agencyId = `${domain}/#recruitment-agency`;
  const websiteId = `${domain}/#website`;
  const webpageId = `${domain}/#webpage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EmploymentAgency",
        "@id": agencyId,
        "name": brandData.name,
        "legalName": "JSM Integrated Services",
        "url": domain,
        "logo": {
          "@type": "ImageObject",
          "url": `${domain}/images/jsm_logo_transparent.png`,
          "width": 512,
          "height": 512,
        },
        "image": `${domain}/images/jsm_logo_black.png`,
        "description":
          "Pan-India senior and junior leadership recruitment across private and government/PSU sectors, including retired Indian Army, Navy, and Air Force officers with 20+ years of service.",
        "telephone": "+91 90808 63448",
        "email": "contact@jsmintegratedservices.com",
        "currenciesAccepted": "INR",
        "paymentAccepted": "Bank Transfer, Commercial Invoice",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Door No. 87, Plot No. 112, Gandhi Nagar, Kottapattu",
          "addressLocality": "Tiruchirappalli",
          "addressRegion": "Tamil Nadu",
          "postalCode": "620021",
          "addressCountry": "IN",
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 10.7905,
          "longitude": 78.7047,
        },
        "areaServed": [
          { "@type": "Country", "name": "India", "identifier": "IN" },
          { "@type": "AdministrativeArea", "name": "South, North, West & East India" },
        ],
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "09:00",
            "closes": "19:00",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        "url": domain,
        "name": brandData.name,
        "description": "Senior Leadership Hiring & Executive Talent Mediation across India",
        "publisher": { "@id": agencyId },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        "url": domain,
        "name": "JSM Integrated Services | Senior & Junior Leadership Hiring, Pan-India",
        "isPartOf": { "@id": websiteId },
        "about": { "@id": agencyId },
        "inLanguage": "en-IN",
      },
      {
        "@type": "FAQPage",
        "@id": `${domain}/#faq`,
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How does JSM's engagement model work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "JSM operates on a pure success-based model with ₹0 upfront retainer. Corporate terms apply strictly to hiring companies only after the candidate's joining period.",
            },
          },
          {
            "@type": "Question",
            "name": "When do corporate commercial terms apply?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Corporate commercial terms apply strictly to the hiring company only after the placed candidate's joining period is completed.",
            },
          },
          {
            "@type": "Question",
            "name": "How does the 90-day free replacement guarantee work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "If a placed candidate leaves within 90 calendar days of joining, JSM runs a priority replacement search for the role at no extra fee.",
            },
          },
          {
            "@type": "Question",
            "name": "Do defence personnel or candidates pay anything?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Registration and placement are 100% free for retired Indian Defence Services officers and all candidates. Candidates never pay.",
            },
          },
          {
            "@type": "Question",
            "name": "How do blind dossiers and confidentiality work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Candidate profiles are shared first as blind dossiers. A signed client agreement is required before dossier sharing or interviews, and a candidate's name and contact details are shared only with their permission.",
            },
          },
        ],
      },
    ],
  };
}

export default function Home() {
  const jsonLdData = generateStructuredData();

  return (
    <div className="bg-[#F6F3EE] text-[#0E1116] min-h-screen w-full max-w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      {/* 2. Hero */}
      <HeroSection />

      {/* 3. Who We Help */}
      <WhoWeHelpSection />

      {/* 4. How It Works */}
      <ProcessSection />

      {/* 5. Why JSM */}
      <ModelComparisonMatrix />

      {/* 7. People */}
      <PeopleSection />

      {/* 8. FAQ */}
      <ExecutiveFAQSection />

      {/* 9. Contact / Enquiry Form */}
      <div id="contact" className="scroll-mt-24" aria-hidden="true" />
      <section
        id="enquiry"
        className="scroll-mt-24 py-14 sm:py-20 bg-white overflow-hidden w-full max-w-full"
        aria-labelledby="enquiry-heading"
      >
        <div className="max-w-[1180px] w-[92%] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C8553D] block mb-2">
              Contact
            </span>
            <h2
              id="enquiry-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-heading font-medium tracking-tight text-[#0E1116] leading-tight mb-2"
            >
              Submit an employer mandate or candidate profile
            </h2>
            <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
              Reach our executive desk directly or send your requirement below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Direct Contact Details */}
            <div className="lg:col-span-4 bg-[#F6F3EE] border border-[#0E1116]/10 rounded-2xl p-6 space-y-5 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C8553D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="text-[#525866] block text-xs">Phone / WhatsApp</span>
                  <a href="tel:+919080863448" className="font-semibold text-[#0E1116] hover:text-[#C8553D] tabular-nums">
                    +91 90808 63448
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C8553D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="text-[#525866] block text-xs">Email</span>
                  <a href="mailto:contact@jsmintegratedservices.com" className="font-semibold text-[#0E1116] hover:text-[#C8553D] break-all block">
                    contact@jsmintegratedservices.com
                  </a>
                  <a href="mailto:info@jsmintegratedservices.com" className="text-xs text-[#525866] hover:text-[#C8553D] break-all block mt-1">
                    info@jsmintegratedservices.com
                  </a>
                  <a href="mailto:help@jsmintegratedservices.com" className="text-xs text-[#525866] hover:text-[#C8553D] break-all block mt-0.5">
                    help@jsmintegratedservices.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8553D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="text-[#525866] block text-xs">Registered Office</span>
                  <span className="text-[#0E1116] leading-relaxed block">
                    Door No. 87, Plot No. 112, Gandhi Nagar, Kottapattu, Tiruchirappalli 620021, Tamil Nadu
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C8553D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="text-[#525866] block text-xs">Desk Hours</span>
                  <span className="text-[#0E1116]">Mon–Sat, 9:00 AM–7:00 PM IST</span>
                </div>
              </div>
            </div>

            {/* Single Enquiry Form */}
            <div className="lg:col-span-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
      {/* 6. Quick Contact Cookie Card */}
      <QuickContactCookie />
    </div>
  );
}
