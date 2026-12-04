"use client";

import React from "react";
import Link from "next/link";
import Script from "next/script";
import { useLanguage } from "@/context/LanguageContext";

const ELFSIGHT_APP_CLASS = "elfsight-app-3e8ddd7c-573c-41f0-9b6e-681c51c7a6fa";

interface GoogleReviewsSectionProps {
  showHeading?: boolean;
  showAllReviewsLink?: boolean;
  className?: string;
}

export function GoogleReviewsSection({
  showHeading = true,
  showAllReviewsLink = false,
  className = "bg-white py-14 lg:py-20 border-b border-slate-200/80",
}: GoogleReviewsSectionProps) {
  const { language } = useLanguage();
  const isAr = language === "ar";

  return (
    <section id="google-reviews" className={className}>
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 space-y-8">
        {showHeading && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-[#F5BA41]" />
                <p className="t-eyebrow text-[#0097CA] tracking-wider">
                  {isAr ? "تقييمات جوجل الموثقة" : "VERIFIED GOOGLE REVIEWS"}
                </p>
              </div>
              <h2 className="t-section-title text-xl sm:text-2xl lg:text-[28px] font-bold text-[#1D264B]">
                {isAr
                  ? "ماذا يقول المسافرون عن تجاربهم معنا"
                  : "Trusted by travelers across Qatar"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                {isAr
                  ? "آراء حقيقية من ضيوفنا عبر جولات الدوحة وسفاري خور العديد والتجارب الثقافية."
                  : "Real Google reviews from guests who explored Doha, Khor Al Adaid, and Qatar with our team."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 self-start sm:self-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FEF8E8] border border-[#F5BA41]/40 text-xs font-bold text-[#1D264B]">
                <span className="text-[#F5BA41] text-sm leading-none">★</span>
                <span>{isAr ? "تقييم 4.9+ على جوجل" : "4.9+ Google Rating"}</span>
              </div>

              {showAllReviewsLink && (
                <Link
                  href="/reviews"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EAF6FD] hover:bg-[#38A9E6] text-[#1D264B] hover:text-white text-xs font-bold transition-colors"
                >
                  <span>{isAr ? "جميع التقييمات" : "See all reviews"}</span>
                  <span>→</span>
                </Link>
              )}
            </div>
          </div>
        )}

        <div className="w-full min-h-[220px]">
          <Script
            src="https://elfsightcdn.com/platform.js"
            strategy="afterInteractive"
          />
          <div
            className={ELFSIGHT_APP_CLASS}
            data-elfsight-app-lazy=""
            suppressHydrationWarning
          />
        </div>
      </div>
    </section>
  );
}
