"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import siteConfig from "@/data/site_config.json";

export function WhatsAppButton() {
  const { language } = useLanguage();
  const digits = siteConfig.whatsapp.replace(/\D/g, "");
  const message = encodeURIComponent(
    language === "ar"
      ? "مرحباً جوّ قطر، أرغب في الاستفسار عن حجز جولة سياحية."
      : "Hello GottQatar, I would like to inquire about booking a tour."
  );
  const href = `https://wa.me/${digits}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={language === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs sm:text-sm shadow-[0_10px_28px_rgba(37,211,102,0.4)] hover:shadow-[0_14px_34px_rgba(37,211,102,0.55)] transition-all duration-200 hover:-translate-y-0.5"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.438-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.344-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.688 2.109 1.156 1.031 2.141 1.344 2.453 1.5.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1s.516.234.594.359c.078.125.078.734-.172 1.438z" />
      </svg>
      <span className="hidden sm:inline">
        {language === "ar" ? "واتساب" : "WhatsApp"}
      </span>
    </a>
  );
}
