import Link from "next/link";
import { brandData } from "@/data/brand";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy",
  description: "How JSM Integrated Services collects, protects, and uses employer and candidate information.",
  path: "/legal/privacy",
});

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F6F3EE] text-[#0E1116] pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto bg-white border border-[#0E1116]/10 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-2xs">
        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1F4E5F] block mb-2">
          {brandData.name}
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-medium text-[#0E1116] mb-3 tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-[#525866] mb-8 pb-4 border-b border-[#0E1116]/10">
          Domain: www.jsmintegratedservices.com &bull; Email: contact@jsmintegratedservices.com
        </p>

        <div className="space-y-6 text-sm sm:text-base text-[#4A5568] leading-relaxed">
          <p>
            <strong>JSM Integrated Services</strong> respects the privacy and confidentiality of hiring companies, senior executives, and retired Indian Defence Services officers who use our website or submit enquiries.
          </p>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              1. Information We Collect
            </h2>
            <p>
              When you submit an enquiry or candidate registration, we collect only the details you provide—such as your name, email address, phone number, organisation, role band, and mandate or career summary. Your details are used only to respond to your enquiry. We never share them without permission.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              2. Blind Dossiers &amp; Candidate Privacy
            </h2>
            <p>
              Candidate registration is free, and candidates never pay. Your profile is first shared with prospective employers strictly as a <strong>blind dossier</strong> without your name, contact details, or current employer identifiers. Your name and contact details are shared only after a signed client agreement is in place and with your explicit permission.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              3. Commercial Terms Summary
            </h2>
            <p>
              Our placement fee (8% to 8.33% of first-year CTC) is paid by the hiring company only. Candidates are never charged. All interviews are coordinated through JSM.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              4. Data Security &amp; Non-Disclosure
            </h2>
            <p>
              We do not sell, rent, or trade client or candidate contact data to third parties. All mandate briefs and candidate dossiers are handled solely by our executive desk.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-medium text-[#0E1116]">
              5. Contact Us
            </h2>
            <p>
              To update, review, or remove your information, contact:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-[#0E1116]">
              <li><strong>Email:</strong> contact@jsmintegratedservices.com</li>
              <li><strong>Phone:</strong> +91 90808 63448 (Mon–Sat, 9:00 AM–7:00 PM IST)</li>
              <li><strong>Registered Office:</strong> Door No. 87, Plot No. 112, Gandhi Nagar, Kottapattu, Tiruchirappalli 620021, Tamil Nadu</li>
            </ul>
          </section>
        </div>

        <div className="mt-10 pt-6 border-t border-[#0E1116]/10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#0E1116] text-white text-xs sm:text-sm font-medium hover:bg-[#C8553D] transition-colors min-h-[44px]"
          >
            Back to Home
          </Link>
          <Link
            href="/legal/terms"
            className="text-xs sm:text-sm font-semibold text-[#1F4E5F] hover:underline"
          >
            Read Terms of Engagement &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
