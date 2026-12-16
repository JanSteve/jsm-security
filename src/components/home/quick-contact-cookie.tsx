"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle2, PhoneCall, ArrowRight } from "lucide-react";

const COOKIE_NAME = "jsm_quick_contact_done";

function hasCookie(name: string): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie.split(";").some((c) => c.trim().startsWith(`${name}=`));
}

function setCookie(name: string, value: string, days = 30) {
  if (typeof document === "undefined") return;
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function QuickContactCookie() {
  const [visible, setVisible] = useState(false);
  const [roleType, setRoleType] = useState<"candidate-registration" | "talent-acquisition">("candidate-registration");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (hasCookie(COOKIE_NAME)) return;
    const timer = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setCookie(COOKIE_NAME, "dismissed", 14);
    setVisible(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      setStatus("error");
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(cleanEmail)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email.");
      return;
    }
    if (!/^[0-9+() -]{10,15}$/.test(cleanPhone)) {
      setStatus("error");
      setErrorMsg("Please enter a valid 10-digit phone number.");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          service: roleType,
          notes:
            roleType === "talent-acquisition"
              ? "Quick pop-up callback request (Recruiter / Hiring Company)"
              : "Quick pop-up callback request (Candidate / Defence Personnel)",
          honeypot: "",
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        setCookie(COOKIE_NAME, "submitted", 30);
        setTimeout(() => setVisible(false), 4500);
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Please check your details and try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please call +91 90808 63448.");
    }
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Quick Contact Form"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[340px] z-50 bg-white border border-[#0E1116]/15 rounded-2xl shadow-xl p-4 sm:p-5 text-[#0E1116]"
      style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex items-start justify-between gap-3 mb-2.5">
        <div className="flex items-center gap-2">
          <PhoneCall className="w-4 h-4 text-[#C8553D] shrink-0" aria-hidden="true" />
          <h3 className="font-heading text-base font-medium text-[#0E1116]">
            Want us to contact you?
          </h3>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close quick contact form"
          className="min-w-[36px] min-h-[36px] -mt-1 -mr-1 inline-flex items-center justify-center rounded-full text-[#525866] hover:bg-[#F6F3EE] hover:text-[#0E1116] transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {status === "success" ? (
        <div className="py-2 space-y-2.5 text-xs sm:text-sm text-[#1F4E5F]">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>Thank you!</strong> We received your details and will contact you soon.
            </p>
          </div>
          {roleType === "talent-acquisition" && (
            <div className="p-2.5 rounded-xl bg-[#F6F3EE] border border-[#0E1116]/10 text-[11px] text-[#374151] leading-relaxed">
              <strong className="text-[#C8553D]">Company Terms:</strong> ₹0 upfront. Market standard is 12.5%–16.67% of CTC; JSM rate is <strong>10% of first-year CTC (+ GST)</strong> payable only after candidate joining.
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
          <p className="text-xs text-[#525866] leading-snug">
            Tell us who you are and our desk will contact you.
          </p>

          <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Are you a candidate or recruiter?">
            <button
              type="button"
              onClick={() => setRoleType("candidate-registration")}
              aria-pressed={roleType === "candidate-registration"}
              className={`min-h-[40px] px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                roleType === "candidate-registration"
                  ? "bg-[#0E1116] text-white border-[#0E1116]"
                  : "bg-[#F6F3EE] text-[#0E1116] border-[#0E1116]/12"
              }`}
            >
              Candidate
            </button>
            <button
              type="button"
              onClick={() => setRoleType("talent-acquisition")}
              aria-pressed={roleType === "talent-acquisition"}
              className={`min-h-[40px] px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                roleType === "talent-acquisition"
                  ? "bg-[#0E1116] text-white border-[#0E1116]"
                  : "bg-[#F6F3EE] text-[#0E1116] border-[#0E1116]/12"
              }`}
            >
              Recruiter / Company
            </button>
          </div>

          <div>
            <label htmlFor="qc-name" className="sr-only">
              Name
            </label>
            <input
              id="qc-name"
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={status === "submitting"}
              className="h-11 min-h-[44px] w-full px-3 rounded-xl border border-[#0E1116]/18 text-sm bg-[#F6F3EE]/40 focus:bg-white focus:border-[#C8553D] outline-none"
            />
          </div>

          <div>
            <label htmlFor="qc-email" className="sr-only">
              Email
            </label>
            <input
              id="qc-email"
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === "submitting"}
              className="h-11 min-h-[44px] w-full px-3 rounded-xl border border-[#0E1116]/18 text-sm bg-[#F6F3EE]/40 focus:bg-white focus:border-[#C8553D] outline-none"
            />
          </div>

          <div>
            <label htmlFor="qc-phone" className="sr-only">
              Phone Number
            </label>
            <input
              id="qc-phone"
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={status === "submitting"}
              className="h-11 min-h-[44px] w-full px-3 rounded-xl border border-[#0E1116]/18 text-sm bg-[#F6F3EE]/40 focus:bg-white focus:border-[#C8553D] outline-none"
            />
          </div>

          {status === "error" && errorMsg && (
            <p role="alert" className="text-xs text-[#C8553D] font-medium">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#0E1116] text-white text-sm font-semibold hover:bg-[#C8553D] transition-colors disabled:opacity-60"
          >
            <span>{status === "submitting" ? "Sending..." : "Submit"}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      )}
    </aside>
  );
}
