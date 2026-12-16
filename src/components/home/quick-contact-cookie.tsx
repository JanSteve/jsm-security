"use client";

import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "./enquiry-form";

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

  useEffect(() => {
    if (hasCookie(COOKIE_NAME)) return;
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    if (!hasCookie(COOKIE_NAME)) {
      setCookie(COOKIE_NAME, "dismissed", 14);
    }
    setVisible(false);
  };

  const handleSuccess = () => {
    setCookie(COOKIE_NAME, "submitted", 30);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="JSM Enquiry & Registration Modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1116]/65 backdrop-blur-[2px] p-3 sm:p-6"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl bg-white">
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close enquiry modal"
          className="sticky top-3 float-right mr-3 mt-3 z-20 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full bg-[#F6F3EE] border border-[#0E1116]/15 text-[#0E1116] hover:bg-[#C8553D] hover:text-white transition-colors shadow-xs"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <EnquiryForm
          className="border-0 shadow-none"
          onSuccess={handleSuccess}
        />
      </div>
    </div>
  );
}
