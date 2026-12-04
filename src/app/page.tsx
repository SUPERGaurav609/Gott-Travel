"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { useLanguage } from "@/context/LanguageContext";
import { useCurrency } from "@/context/CurrencyContext";

import catalogData from "@/data/catalog_experiences.json";
import { CatalogExperience } from "@/types";

import {
  Search,
  Star,
  Check,
  ShieldCheck,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  Compass,
  Users
} from "lucide-react";

// ============================================================================
// BRAND-ALIGNED HOMEPAGE DATA (VERIFIED CLEAN QATAR IMAGERY ONLY)
// ============================================================================

const CLEAN_IMAGE_OVERRIDES: Record<string, string> = {
  "doha-city-tour-with-desert-safari-7-hours": "/images/desert_safari_halfday.jpg",
  "museum-of-illusions-doha": "/images/tour_lusail_city.jpg",
  "doha-fishing-tour-10-hours": "/images/dest_doha.jpg",
  "purple-island-kayaking-tour-4-hours": "/images/desert_safari_sunrise.jpg",
  "dukhan-west-coast-tour-4-hours": "/images/desert_safari_sunset.jpg",
  "panda-house-al-khor-with-zoo-tour-4-hours": "/images/tour_doha_city_fullday.jpg",
  "zubara-north-coast-tour-with-kayaking-7-hours": "/images/cat_historical.jpg",
};

function getHomepageTourImage(tour: CatalogExperience): string {
  return CLEAN_IMAGE_OVERRIDES[tour.slug] ?? tour.image;
}

const SEARCH_CHIPS = [
  { label: "Inland Sea Safari", labelAr: "سفاري خور العديد", term: "Desert Safari" },
  { label: "Doha & Souq Waqif", labelAr: "الدوحة وسوق واقف", term: "Doha" },
  { label: "Lusail Skyline", labelAr: "أفق مدينة لوسيل", term: "Lusail" },
  { label: "Cultural & Museums", labelAr: "المتاحف والتراث", term: "Museum" },
  { label: "Quad & Adventure", labelAr: "الدبابات والمغامرة", term: "Quad" }
];

const CATEGORIES = [
  {
    id: "Desert",
    name: "Desert Safari",
    nameAr: "سفاري الصحراء",
    subtitle: "Inland Sea & Dunes",
    subtitleAr: "خور العديد والكثبان",
    image: "/images/desert_safari_sunrise.jpg",
    href: "/experiences?category=Desert"
  },
  {
    id: "City",
    name: "Doha & Dhow Cruise",
    nameAr: "الدوحة والرحلة البحرية",
    subtitle: "Skyline & Corniche",
    subtitleAr: "الأبراج والكورنيش",
    image: "/images/combo_dhow_cruise.jpg",
    href: "/experiences?category=City"
  },
  {
    id: "Cultural",
    name: "Katara & Culture",
    nameAr: "كتارا والثقافة",
    subtitle: "Heritage & Souqs",
    subtitleAr: "التراث وسوق واقف",
    image: "/images/tour_katara_cultural.jpg",
    href: "/experiences?category=Cultural"
  },
  {
    id: "Island",
    name: "Banana Island",
    nameAr: "جزيرة البنانا",
    subtitle: "Luxury Day Resort",
    subtitleAr: "منتجع جزيرة فاخر",
    image: "/images/tour_banana_island.jpg",
    href: "/experiences/banana-island-day-tour-doha"
  },
  {
    id: "Adventure",
    name: "Meryal & Parks",
    nameAr: "مريال والمغامرات",
    subtitle: "Waterparks & Thrills",
    subtitleAr: "الحدائق المائية والترفيه",
    image: "/images/adventure_meryal_waterpark.jpg",
    href: "/experiences?category=Adventure"
  },
  {
    id: "multiday",
    name: "Overnight Camps",
    nameAr: "التخييم والمبيت",
    subtitle: "Under Desert Stars",
    subtitleAr: "تحت نجوم الصحراء",
    image: "/images/desert_safari_overnight.jpg",
    href: "/multiday"
  }
];

const CURATED_TABS = [
  { id: "highlights", label: "Top Highlights", labelAr: "أبرز التجارب" },
  { id: "desert", label: "Desert Safari", labelAr: "سفاري الصحراء" },
  { id: "city", label: "Doha & Lusail", labelAr: "الدوحة ولوسيل" },
  { id: "culture", label: "Culture & Heritage", labelAr: "الثقافة والتراث" },
  { id: "adventure", label: "Adventure & Parks", labelAr: "المغامرات والحدائق" }
];

const CURATED_SLUGS_BY_TAB: Record<string, string[]> = {
  highlights: [
    "half-day-desert-safari-inland-sea-qatar",
    "doha-city-tour-with-dhow-cruise-4-5-hours",
    "katara-cultural-tour-2-hours",
    "banana-island-day-tour-doha"
  ],
  desert: [
    "half-day-desert-safari-inland-sea-qatar",
    "sunrise-desert-safari",
    "sunset-desert-safari",
    "overnight-desert-safari-qatar"
  ],
  city: [
    "doha-city-tour-with-dhow-cruise-4-5-hours",
    "full-day-doha-city-tour-6-hours",
    "doha-express-city-tour-4-hours",
    "lusail-city-tour-4-hours"
  ],
  culture: [
    "katara-cultural-tour-2-hours",
    "sheikh-faisal-museum-camel-track-tour",
    "full-day-museum-tour-6-hours",
    "doha-express-city-tour-4-hours"
  ],
  adventure: [
    "meryal-waterpark-ultimate-water-adventure",
    "banana-island-day-tour-doha",
    "full-day-desert-safari-with-quad-bike-inland-sea",
    "half-day-desert-safari-inland-sea-qatar"
  ]
};

const SIGNATURE_ESCAPES = [
  {
    id: "escape-1",
    slug: "overnight-desert-safari-qatar",
    title: "Overnight Desert Camp Under the Stars",
    titleAr: "مبيت في مخيم صحراوي تحت النجوم",
    destination: "Khor Al Adaid · Overnight",
    destinationAr: "خور العديد · مبيت",
    badge: "Signature Escape",
    badgeAr: "تجربة مميزة",
    rating: 4.95,
    reviews: 1420,
    price: 1800,
    image: "/images/desert_safari_overnight.jpg"
  },
  {
    id: "escape-2",
    slug: "full-day-desert-safari-with-quad-bike-inland-sea",
    title: "Full Day Inland Sea & Quad Bike Expedition",
    titleAr: "سفاري يوم كامل مع دراجات الدفع الرباعي",
    destination: "Sealine Dunes · 8 Hours",
    destinationAr: "كثبان سيلين · 8 ساعات",
    badge: "Best Value",
    badgeAr: "الأكثر طلباً",
    rating: 4.92,
    reviews: 1180,
    price: 1000,
    image: "/images/desert_safari_fullday_atv.jpg"
  },
  {
    id: "escape-3",
    slug: "lusail-city-tour-4-hours",
    title: "Lusail Marina, Katara Towers & City Tour",
    titleAr: "جولة مرسى لوسيل وأبراج كتارا والمدينة",
    destination: "Doha & Lusail · 4 Hours",
    destinationAr: "الدوحة ولوسيل · 4 ساعات",
    badge: "Private Guide",
    badgeAr: "مرشد خاص",
    rating: 4.90,
    reviews: 840,
    price: 550,
    image: "/images/tour_lusail_city.jpg"
  }
];

export default function HomePage() {
  const router = useRouter();
  const { language } = useLanguage();
  const { formatPrice } = useCurrency();
  const isAr = language === "ar";

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<string>("highlights");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/experiences?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/experiences");
    }
  };

  const handleChipClick = (term: string) => {
    router.push(`/experiences?q=${encodeURIComponent(term)}`);
  };

  const curatedTours = useMemo(() => {
    const allTours = catalogData as CatalogExperience[];
    const targetSlugs = CURATED_SLUGS_BY_TAB[activeTab] ?? CURATED_SLUGS_BY_TAB.highlights;
    const selected = targetSlugs
      .map((slug) => allTours.find((t) => t.slug === slug))
      .filter((t): t is CatalogExperience => Boolean(t));
    return selected.length > 0 ? selected : allTours.slice(0, 4);
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFC] text-[#1D264B] font-sans">
      <Navbar />

      <main className="flex-1">
        {/* ==============================================================
            SECTION 1: HERO HEADER — NAVY, SKY BLUE & WARM SUN YELLOW
            ============================================================== */}
        <section className="relative min-h-[600px] sm:min-h-[650px] lg:min-h-[720px] flex flex-col justify-center bg-[#131B3A] text-white overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-24">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Image
              src="/brand/hero/home-hero.jpg"
              alt="Gott Qatar 4x4 Land Cruisers crossing golden desert dunes alongside Khor Al Adaid Inland Sea at sunset"
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131B3A] via-[#131B3A]/55 to-[#131B3A]/45" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#131B3A]/90 via-[#1D264B]/45 to-transparent rtl:bg-gradient-to-l" />
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 w-full space-y-5">
            {/* Brand Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
              <span className="w-2 h-2 rounded-full bg-[#F5BA41]" />
              <span className="t-eyebrow text-white/95 tracking-[0.16em]">
                {isAr
                  ? "الدوحة، قطر · تنظيم الرحلات السياحية منذ 2010"
                  : "DOHA, QATAR · OPERATING SINCE 2010"}
              </span>
            </div>

            {/* Headline */}
            <h1 className="t-hero-title text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.12] max-w-3xl">
              {isAr ? (
                <>
                  اكتشف جمال قطر مع{" "}
                  <span className="text-[#F5BA41]">جوّ قطر</span> — برحلات صُممت بشغف.
                </>
              ) : (
                <>
                  Experience Qatar the{" "}
                  <span className="text-[#F5BA41]">local</span> way, from golden dunes to Doha’s coast.
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
              {isAr
                ? "فريق قطري محلي ينظم لك سفاري خور العديد، جولات الدوحة ولوسيل، والرحلات البحرية والثقافية بأعلى معايير الضيافة."
                : "Your Doha-based travel partner for Inland Sea 4x4 safaris, cultural walks through Souq Waqif, and tailored Qatar journeys."}
            </p>

            {/* Search Capsule */}
            <div className="pt-1 max-w-2xl w-full">
              <form
                onSubmit={handleSearchSubmit}
                className="bg-white/[0.13] hover:bg-white/[0.17] backdrop-blur-xl border border-white/25 rounded-2xl p-4 sm:p-5 shadow-[0_20px_50px_rgba(19,27,58,0.45)] transition-all"
              >
                <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#FAD375] mb-2.5">
                  {isAr ? "ماذا تود أن تستكشف في قطر؟" : "WHERE WOULD YOU LIKE TO EXPLORE?"}
                </label>

                <div className="relative flex items-center">
                  <Search className="absolute left-3.5 rtl:left-auto rtl:right-3.5 w-4 h-4 text-[#38A9E6] pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isAr
                        ? "ابحث عن سفاري، الدوحة، لوسيل، أو متاحف..."
                        : "Search Inland Sea, Lusail, Souq Waqif, or desert camp..."
                    }
                    suppressHydrationWarning
                    className="w-full pl-10 pr-24 rtl:pl-24 rtl:pr-10 py-3 rounded-xl bg-[#131B3A]/75 hover:bg-[#131B3A]/85 focus:bg-[#131B3A] text-white placeholder-white/60 text-xs sm:text-sm border border-white/20 focus:outline-hidden focus:border-[#38A9E6] transition-all font-medium"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 rtl:right-auto rtl:left-1.5 px-4 py-2 rounded-lg bg-[#38A9E6] hover:bg-[#0097CA] text-white text-xs font-bold transition-all shadow-sm cursor-pointer whitespace-nowrap"
                  >
                    {isAr ? "بحث" : "Search"}
                  </button>
                </div>

                {/* Quick Chips */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {SEARCH_CHIPS.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => handleChipClick(chip.term)}
                      className="text-[11px] font-semibold text-white/90 bg-white/10 hover:bg-[#F5BA41] hover:text-[#131B3A] border border-white/20 hover:border-[#F5BA41] px-3 py-1 rounded-full transition-all cursor-pointer"
                    >
                      {isAr ? chip.labelAr : chip.label}
                    </button>
                  ))}
                </div>
              </form>
            </div>
          </div>

          {/* Bottom Trust Strip */}
          <div className="absolute bottom-0 inset-x-0 bg-[#131B3A]/85 backdrop-blur-md border-t border-white/15 py-3 z-10">
            <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 flex items-center justify-between sm:justify-start gap-5 sm:gap-9 text-[11px] sm:text-xs font-semibold text-white/95 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-2 shrink-0">
                <Star className="w-4 h-4 fill-[#F5BA41] text-[#F5BA41] shrink-0" />
                <span className="whitespace-nowrap">
                  {isAr ? "4.9 تقييم ممتاز عبر جوجل" : "4.9+ Rated on Google"}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Check className="w-4 h-4 text-[#38A9E6] shrink-0" />
                <span className="whitespace-nowrap">
                  {isAr ? "إلغاء مرن ومجاني" : "Free flexible cancellation"}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Check className="w-4 h-4 text-[#F5BA41] shrink-0" />
                <span className="whitespace-nowrap">
                  {isAr ? "مرشدون مرخصون في الدوحة" : "Licensed Doha guides"}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Check className="w-4 h-4 text-[#38A9E6] shrink-0" />
                <span className="whitespace-nowrap">
                  {isAr ? "تأكيد فوري للحجز" : "Instant confirmation"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 2: EXPLORE BY CATEGORY (CLEAN 6-TILE STRIP)
            ============================================================== */}
        <section className="bg-[#FAFBFC] py-12 lg:py-16 border-b border-slate-200/80">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#F5BA41]" />
                  <p className="t-eyebrow text-[#0097CA]">
                    {isAr ? "ابدأ استكشافك" : "START YOUR JOURNEY"}
                  </p>
                </div>
                <h2 className="t-section-title text-xl sm:text-2xl lg:text-[26px] font-bold text-[#1D264B]">
                  {isAr ? "تصفح حسب نوع التجربة" : "Explore Qatar by category"}
                </h2>
              </div>
              <Link
                href="/experiences"
                className="text-xs sm:text-sm font-bold text-[#0097CA] hover:text-[#1D264B] inline-flex items-center gap-1 transition-colors"
              >
                <span>{isAr ? "جميع التجارب (27)" : "Browse all 27 experiences"}</span>
                <span>→</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-5">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={cat.href}
                  className="group flex flex-col rounded-2xl bg-white p-2.5 border border-slate-200/80 shadow-xs hover:shadow-lg hover:border-[#38A9E6]/60 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 45vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#131B3A]/40 via-transparent to-transparent" />
                  </div>
                  <div className="pt-2.5 px-1 pb-0.5">
                    <div className="text-xs sm:text-[13px] font-bold text-[#1D264B] group-hover:text-[#0097CA] transition-colors">
                      {isAr ? cat.nameAr : cat.name}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                      {isAr ? cat.subtitleAr : cat.subtitle}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 3: CURATED EXPERIENCES (SINGLE TABBED SHOWCASE)
            ============================================================== */}
        <section className="bg-white py-14 lg:py-20 border-b border-slate-200/80">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 space-y-7">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#38A9E6]" />
                  <p className="t-eyebrow text-[#0097CA]">
                    {isAr ? "اختياراتنا المميزة" : "CURATED IN QATAR"}
                  </p>
                </div>
                <h2 className="t-section-title text-xl sm:text-2xl lg:text-[28px] font-bold text-[#1D264B]">
                  {isAr ? "أكثر الجولات طلباً في الدوحة" : "Handpicked Qatar experiences"}
                </h2>
              </div>

              <Link
                href="/experiences"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EAF6FD] hover:bg-[#38A9E6] text-[#1D264B] hover:text-white text-xs font-bold transition-colors self-start md:self-auto"
              >
                <span>{isAr ? "عرض جميع الباقات" : "View full catalog"}</span>
                <span>→</span>
              </Link>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {CURATED_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap border ${
                      isActive
                        ? "bg-[#1D264B] text-white border-[#1D264B] shadow-sm"
                        : "bg-[#FAFBFC] hover:bg-[#EAF6FD] text-[#1D264B] border-slate-200"
                    }`}
                  >
                    {isAr ? tab.labelAr : tab.label}
                  </button>
                );
              })}
            </div>

            {/* Clean 4-Card Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {curatedTours.map((tour) => (
                <Link
                  key={tour.id}
                  href={`/experiences/${tour.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-[#38A9E6]/60 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={getHomepageTourImage(tour)}
                        alt={tour.title}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {tour.bestseller && (
                        <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3 z-10">
                          <span className="bg-[#F5BA41] text-[#131B3A] text-[10px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-full shadow-xs">
                            {isAr ? "الأكثر مبيعاً" : "Bestseller"}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#0097CA]">
                        {isAr && tour.categoryAr ? tour.categoryAr : tour.category} ·{" "}
                        <span className="text-slate-500 font-medium">{tour.duration}</span>
                      </div>

                      <h3 className="text-[14px] font-semibold text-[#1D264B] group-hover:text-[#0097CA] transition-colors leading-snug line-clamp-2 min-h-[40px]">
                        {isAr && tour.titleAr ? tour.titleAr : tour.title}
                      </h3>

                      <div className="flex items-center gap-1.5 text-xs pt-0.5">
                        <Star className="w-3.5 h-3.5 fill-[#F5BA41] text-[#F5BA41]" />
                        <span className="font-bold text-[#1D264B]">{tour.rating}</span>
                        <span className="text-slate-500">
                          ({tour.reviews.toLocaleString()})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 pt-3 border-t border-slate-100 flex items-baseline justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 block leading-none">
                        {isAr ? "يبدأ من" : "From"}
                      </span>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-base font-bold text-[#1D264B]">
                          {formatPrice(tour.price)}
                        </span>
                        {tour.originalPrice && (
                          <span className="text-[11px] text-slate-400 line-through">
                            {formatPrice(tour.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <span className="text-xs font-bold text-[#0097CA] group-hover:text-[#1D264B] inline-flex items-center gap-1 transition-colors">
                      <span>{isAr ? "التفاصيل" : "Explore"}</span>
                      <span>→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 4: WHO WE ARE — THE GOTT QATAR STORY & TRUST
            ============================================================== */}
        <section className="bg-[#F4F8FB] py-16 lg:py-24 border-b border-slate-200/80">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
              {/* Left: Brand Narrative */}
              <div className="space-y-6">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F5BA41]" />
                    <p className="t-eyebrow text-[#0097CA] tracking-wider">
                      {isAr ? "قصتنا في قطر" : "WHO WE ARE · GOTT QATAR"}
                    </p>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#1D264B] leading-tight tracking-tight">
                    {isAr
                      ? "ضيافة قطرية أصيلة وتخطيط دقيق منذ عام 2010."
                      : "More than bookings — a Doha team crafting memorable journeys since 2010."}
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {isAr
                    ? "جَوّ قطر (Go for Organizing Tourist Trips) ليست مجرد منصة حجز عادية. نحن فريق محلي متكامل نصمم المسارات، ندرب المرشدين والسائقين، ونشرف على أدق تفاصيل رحلتك من الاستقبال وحتى العودة."
                    : "Gott Qatar (Go for Organizing Tourist Trips) is built on genuine Arabian hospitality. Rather than listing anonymous third-party tickets, our Doha-based team operates routes directly, briefs every guide, and stays with you from hotel pickup to drop-off."}
                </p>

                {/* 3 Brand Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs space-y-1.5">
                    <div className="w-8 h-8 rounded-lg bg-[#EAF6FD] text-[#0097CA] flex items-center justify-center">
                      <Compass className="w-4 h-4" />
                    </div>
                    <strong className="block text-xs font-bold text-[#1D264B]">
                      {isAr ? "خبرة محلية منذ 2010" : "Doha-Based Since 2010"}
                    </strong>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      {isAr
                        ? "تخطيط مباشر من قلب الدوحة."
                        : "Routes run by our own local operations team."}
                    </p>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs space-y-1.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FEF8E8] text-[#D99B16] flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <strong className="block text-xs font-bold text-[#1D264B]">
                      {isAr ? "مرشدون وسيارات معتمدة" : "Licensed Guides & 4x4"}
                    </strong>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      {isAr
                        ? "أمان وراحة تامة في كل جولة."
                        : "Vetted desert drivers and certified guides."}
                    </p>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs space-y-1.5">
                    <div className="w-8 h-8 rounded-lg bg-[#EAF6FD] text-[#0097CA] flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                    <strong className="block text-xs font-bold text-[#1D264B]">
                      {isAr ? "دعم شخصي مستمر" : "Personal Guest Support"}
                    </strong>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      {isAr
                        ? "تواصل مباشر وسريع قبل وأثناء الرحلة."
                        : "Direct WhatsApp & phone support anytime."}
                    </p>
                  </div>
                </div>

                {/* CTA + Stats Row */}
                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1D264B] hover:bg-[#131B3A] text-white text-xs sm:text-sm font-bold shadow-md transition-all"
                  >
                    <span>{isAr ? "تعرّف على جوّ قطر" : "Read our story"}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </Link>

                  <div className="flex items-center gap-5 text-xs">
                    <div>
                      <span className="block text-lg font-extrabold text-[#1D264B] leading-none">
                        15+
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {isAr ? "سنوات خبرة" : "Years in Qatar"}
                      </span>
                    </div>
                    <div className="h-7 w-px bg-slate-300" />
                    <div>
                      <span className="block text-lg font-extrabold text-[#0097CA] leading-none">
                        50K+
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {isAr ? "مسافر سعيد" : "Happy travelers"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Clean 2-Image Visual Collage */}
              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-lg border border-white">
                    <Image
                      src="/images/desert_safari_halfday.jpg"
                      alt="Gott Qatar 4x4 Land Cruiser on Sealine Desert Dunes"
                      fill
                      sizes="(min-width: 1024px) 24vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="rounded-2xl bg-[#1D264B] text-white p-4 shadow-md flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F5BA41] text-[#131B3A] font-extrabold text-sm flex items-center justify-center shrink-0">
                      4.95
                    </div>
                    <div>
                      <div className="text-xs font-bold">
                        {isAr ? "تقييم ممتاز" : "Top Guest Rated"}
                      </div>
                      <div className="text-[11px] text-white/75">
                        {isAr ? "عبر رحلات قطر" : "Across Doha & Inland Sea"}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-6">
                  <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-sm flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#EAF6FD] text-[#0097CA] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#1D264B]">
                        {isAr ? "انطلاق يومي" : "Daily Departures"}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {isAr ? "توصيل من الفندق والمطار" : "Hotel & airport pickup"}
                      </div>
                    </div>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-lg border border-white">
                    <Image
                      src="/images/tour_doha_express.jpg"
                      alt="Souq Waqif Traditional Market with Doha West Bay Skyline"
                      fill
                      sizes="(min-width: 1024px) 24vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 5: DESTINATION SPOTLIGHT — BRAND NAVY (#1D264B)
            ============================================================== */}
        <section className="relative bg-[#1D264B] text-white py-16 lg:py-22 overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              {/* Left Editorial Content */}
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5BA41]" />
                  <span className="t-eyebrow text-[#FAD375] tracking-wider">
                    {isAr ? "وجهة قطر الأيقونية" : "QATAR SIGNATURE SPOTLIGHT"}
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.12] tracking-tight">
                  {isAr
                    ? "خور العديد: حيث تعانق كثبان الصحراء مياه البحر."
                    : "Khor Al Adaid: Where golden dunes meet the sea."}
                </h2>

                <p className="text-sm sm:text-base text-white/80 max-w-xl leading-relaxed">
                  {isAr
                    ? "أحد الأماكن النادرة في العالم المعترف بها من اليونسكو. استمتع بقيادة الدفع الرباعي، التزلج على الرمال، وغروب الشمس الساحر مع الضيافة العربية."
                    : "One of the rare places on earth recognized by UNESCO where desert dunes plunge straight into turquoise Gulf waters. Experience dune bashing, sandboarding, and authentic sunset hospitality."}
                </p>

                {/* Highlight Stats */}
                <div className="grid grid-cols-3 gap-3 pt-1">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <div className="text-xl font-extrabold text-[#F5BA41]">UNESCO</div>
                    <p className="text-[11px] text-white/75 mt-0.5">
                      {isAr ? "محمية طبيعية فريدة" : "Recognized Reserve"}
                    </p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <div className="text-xl font-extrabold text-[#38A9E6]">4x4</div>
                    <p className="text-[11px] text-white/75 mt-0.5">
                      {isAr ? "سائقون محترفون" : "Expert Desert Fleet"}
                    </p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <div className="text-xl font-extrabold text-white">4–8h</div>
                    <p className="text-[11px] text-white/75 mt-0.5">
                      {isAr ? "خيارات مرنة" : "Flexible Schedules"}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/experiences/half-day-desert-safari-inland-sea-qatar"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5BA41] hover:bg-[#eab035] text-[#131B3A] text-xs sm:text-sm font-extrabold shadow-lg transition-all"
                  >
                    <span>{isAr ? "احجز سفاري خور العديد" : "Explore Inland Sea Safari"}</span>
                    <span>→</span>
                  </Link>
                  <Link
                    href="/experiences?category=Desert"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs sm:text-sm font-semibold transition-all"
                  >
                    <span>{isAr ? "جميع رحلات الصحراء" : "All desert tours"}</span>
                  </Link>
                </div>
              </div>

              {/* Right Visual Card */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl border border-white/15">
                <Image
                  src="/images/desert_safari_sunset.jpg"
                  alt="Sunset hospitality on Qatar desert dunes overlooking Khor Al Adaid"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131B3A]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-[#131B3A]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[#F5BA41] shrink-0" />
                    <span className="text-xs font-semibold text-white">
                      {isAr ? "سيلين وخور العديد، جنوب قطر" : "Sealine & Khor Al Adaid, South Qatar"}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-[#38A9E6] whitespace-nowrap">
                    {isAr ? "جولات يومية" : "Daily Tours"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 6: SIGNATURE & MULTI-DAY ESCAPES (3 CARDS)
            ============================================================== */}
        <section className="bg-[#FAFBFC] py-14 lg:py-20 border-b border-slate-200/80">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#38A9E6]" />
                  <p className="t-eyebrow text-[#0097CA]">
                    {isAr ? "رحلات متكاملة" : "EXTENDED & PRIVATE ESCAPES"}
                  </p>
                </div>
                <h2 className="t-section-title text-xl sm:text-2xl lg:text-[26px] font-bold text-[#1D264B]">
                  {isAr ? "تجارب مختارة ليوم كامل أو مبيت" : "Signature day & overnight escapes"}
                </h2>
              </div>
              <Link
                href="/multiday"
                className="text-xs sm:text-sm font-bold text-[#0097CA] hover:text-[#1D264B] flex items-center gap-1 transition-colors"
              >
                <span>{isAr ? "عرض الرحلات المتعددة" : "View multi-day tours"}</span>
                <span>→</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SIGNATURE_ESCAPES.map((item) => (
                <Link
                  key={item.id}
                  href={`/experiences/${item.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-[#38A9E6]/60 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3 z-10">
                        <span className="bg-[#131B3A]/90 backdrop-blur-xs text-[#F5BA41] text-[10px] font-extrabold uppercase px-3 py-1 rounded-full border border-white/15">
                          {isAr ? item.badgeAr : item.badge}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#0097CA]">
                        {isAr ? item.destinationAr : item.destination}
                      </div>
                      <h3 className="text-base font-bold text-[#1D264B] group-hover:text-[#0097CA] transition-colors leading-snug line-clamp-2 min-h-[44px]">
                        {isAr ? item.titleAr : item.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs pt-0.5">
                        <Star className="w-3.5 h-3.5 fill-[#F5BA41] text-[#F5BA41]" />
                        <span className="font-bold text-[#1D264B]">{item.rating}</span>
                        <span className="text-slate-500">
                          ({item.reviews.toLocaleString()})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-slate-100 flex items-baseline justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 block leading-none">
                        {isAr ? "يبدأ من" : "From"}
                      </span>
                      <span className="text-base font-bold text-[#1D264B] mt-1 block">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#0097CA] group-hover:text-[#1D264B] flex items-center gap-1 transition-colors">
                      <span>{isAr ? "عرض التجربة" : "View details"}</span>
                      <span>→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 7: VERIFIED GOOGLE REVIEWS (ELFSIGHT)
            ============================================================== */}
        <GoogleReviewsSection showAllReviewsLink />
      </main>

      <Footer />
    </div>
  );
}
