"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { useLanguage } from "@/context/LanguageContext";
import { Star, Award, ShieldCheck, ArrowRight } from "lucide-react";

export default function ReviewsPage() {
  const { language } = useLanguage();
  const isAr = language === "ar";

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFC] text-[#1D264B] font-sans">
      <Navbar />

      <main className="flex-1">
        {/* ==============================================================
            SECTION 1: HERO HEADER & RATING OVERVIEW
            ============================================================== */}
        <section className="relative bg-[#131B3A] text-white overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-14 lg:pb-20">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Image
              src="/images/desert_safari_sunset.jpg"
              alt="Gott Qatar guest sunset desert experience"
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131B3A] via-[#131B3A]/80 to-[#131B3A]/65" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#131B3A]/95 via-[#1D264B]/65 to-transparent rtl:bg-gradient-to-l" />
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                  <span className="w-2 h-2 rounded-full bg-[#F5BA41]" />
                  <span className="t-eyebrow text-white/95 tracking-[0.16em]">
                    {isAr ? "تقييمات المسافرين · جوجل" : "GUEST REVIEWS · GOOGLE & VERIFIED"}
                  </span>
                </div>

                <h1 className="t-hero-title text-3xl sm:text-4xl lg:text-[46px] font-bold text-white leading-[1.12] tracking-tight">
                  {isAr ? (
                    <>
                      ثقة آلاف <span className="text-[#F5BA41]">المسافرين</span> في قطر.
                    </>
                  ) : (
                    <>
                      Real stories from <span className="text-[#F5BA41]">travelers</span> across Qatar.
                    </>
                  )}
                </h1>

                <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed">
                  {isAr
                    ? "اقرأ آراء وتجارب ضيوفنا المباشرة من جوجل حول سفاري خور العديد، جولات الدوحة، والرحلات البحرية والثقافية."
                    : "Read verified Google reviews and traveler feedback across our Khor Al Adaid desert safaris, Doha city tours, and private cultural excursions."}
                </p>
              </div>

              {/* Rating Summary Card */}
              <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 sm:p-7 space-y-5 shadow-2xl">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#F5BA41] text-[#131B3A] flex flex-col items-center justify-center font-extrabold shrink-0 shadow-md">
                      <span className="text-2xl leading-none">4.95</span>
                      <span className="text-[10px] font-bold mt-0.5">/ 5.0</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-[#F5BA41]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#F5BA41]" />
                        ))}
                      </div>
                      <p className="text-sm font-bold text-white mt-1">
                        {isAr ? "تقييم ممتاز عبر جوجل" : "Excellent Guest Rating"}
                      </p>
                      <p className="text-xs text-white/75">
                        {isAr ? "أكثر من 50,000 ضيف سعيد" : "50,000+ satisfied guests since 2010"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/15 text-xs">
                  <div className="flex items-center gap-2 text-white/90">
                    <Award className="w-4 h-4 text-[#F5BA41] shrink-0" />
                    <span>{isAr ? "جوائز ضيافة معتمدة" : "Top Rated Operator"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <ShieldCheck className="w-4 h-4 text-[#38A9E6] shrink-0" />
                    <span>{isAr ? "فريق محلي مرخص" : "Licensed Doha Guides"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 2: LIVE GOOGLE REVIEWS (ELFSIGHT WIDGET)
            ============================================================== */}
        <GoogleReviewsSection
          showHeading={true}
          showAllReviewsLink={false}
          className="bg-white py-14 lg:py-20 border-b border-slate-200/80"
        />

        {/* ==============================================================
            SECTION 3: BOOK YOUR OWN EXPERIENCE CTA
            ============================================================== */}
        <section className="bg-[#F4F8FB] py-14 lg:py-18">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="rounded-3xl bg-[#1D264B] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-xl">
              <div className="space-y-2 max-w-2xl">
                <p className="t-eyebrow text-[#F5BA41]">
                  {isAr ? "ابدأ رحلتك القادمة" : "READY TO EXPLORE QATAR?"}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {isAr
                    ? "احجز تجربتك القطرية القادمة مع فريقنا المحلي."
                    : "Plan your Qatar journey with our Doha team."}
                </h2>
                <p className="text-xs sm:text-sm text-white/80">
                  {isAr
                    ? "تصفح جميع الباقات السياحية أو تواصل معنا لتخصيص جولة تناسب جدولك."
                    : "Browse all 27 curated experiences or reach out for a tailored private itinerary."}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  href="/experiences"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F5BA41] hover:bg-[#e5aa30] text-[#131B3A] text-xs sm:text-sm font-extrabold shadow-md transition-all"
                >
                  <span>{isAr ? "تصفح التجارب" : "Explore experiences"}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs sm:text-sm font-semibold transition-all"
                >
                  <span>{isAr ? "تواصل معنا" : "Contact us"}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
