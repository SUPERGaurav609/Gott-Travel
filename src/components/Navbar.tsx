"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCurrency } from "@/context/CurrencyContext";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { CartDrawer } from "./CartDrawer";
import {
  ShoppingBag,
  ChevronDown,
  Menu,
  X,
  Globe,
  MapPin,
  Check
} from "lucide-react";
import { Language } from "@/translations";

// Exactly the destination of Gott Qatar
const DESTINATION_LIST = [
  { name: "Doha & Qatar", nameAr: "الدوحة وقطر", slug: "doha", destinationParam: "Doha" },
];

// Experiences dropdown sections & items mapped to Gott Qatar's 27 packages
const EXPERIENCES_DROPDOWN_SECTIONS = [
  {
    title: "Desert Safari Tours",
    titleAr: "سفاري صحراء الدوحة",
    items: [
      { label: "Overnight Desert Safari", labelAr: "سفاري المبيت في الصحراء", href: "/experiences/overnight-desert-safari-qatar" },
      { label: "Sunrise Desert Safari", labelAr: "سفاري شروق الشمس", href: "/experiences/sunrise-desert-safari" },
      { label: "Sunset Desert Safari", labelAr: "سفاري غروب الشمس", href: "/experiences/sunset-desert-safari" },
      { label: "Full Day Desert Safari & ATV", labelAr: "سفاري يوم كامل والدبابات", href: "/experiences/full-day-desert-safari-with-quad-bike-inland-sea" },
      { label: "Half Day Desert Safari", labelAr: "سفاري نصف يوم وخور العديد", href: "/experiences/half-day-desert-safari-inland-sea-qatar" },
      { label: "Doha City & Desert Safari", labelAr: "جولة المدينة وسفاري الصحراء", href: "/experiences/doha-city-tour-with-desert-safari-7-hours" },
    ],
  },
  {
    title: "City & Sightseeing",
    titleAr: "جولات وتجارب المدينة",
    items: [
      { label: "Lusail City Tour", labelAr: "جولة مدينة لوسيل الحديثة", href: "/experiences/lusail-city-tour-4-hours" },
      { label: "Full Day Doha City Tour", labelAr: "جولة مدينة الدوحة يوم كامل", href: "/experiences/full-day-doha-city-tour-6-hours" },
      { label: "Doha Express City Tour", labelAr: "جولة الدوحة السريعة", href: "/experiences/doha-express-city-tour-4-hours" },
      { label: "FIFA World Cup Stadiums", labelAr: "جولة ملاعب المونديال", href: "/experiences/fifa-stadiums-tour-4-hours" },
      { label: "Exclusive Shopping Tour", labelAr: "جولة التسوق الفاخرة", href: "/experiences/exclusive-shopping-tour-4-hours" },
      { label: "Banana Island Day Tour", labelAr: "رحلة جزيرة البنانا الفاخرة", href: "/experiences/banana-island-day-tour-doha" },
      { label: "Katara Cultural Tour", labelAr: "جولة قرية كتارا الثقافية", href: "/experiences/katara-cultural-tour-2-hours" },
    ],
  },
  {
    title: "Adventure & Water Parks",
    titleAr: "المغامرات والحدائق المائية",
    items: [
      { label: "Doha Fishing Tour (10h)", labelAr: "رحلة صيد الأسماك بالدوحة", href: "/experiences/doha-fishing-tour-10-hours" },
      { label: "Meryal Waterpark Adventure", labelAr: "حديقة مريال المائية", href: "/experiences/meryal-waterpark-ultimate-water-adventure" },
      { label: "Desert Falls Water & Adventure", labelAr: "شلالات الصحراء المائية", href: "/experiences/desert-falls-water-adventure-park" },
      { label: "Jet Ski Adventure in Doha", labelAr: "جيت سكي في مياه الدوحة", href: "/experiences/jet-ski-adventure-in-doha" },
      { label: "Parasailing Experience in Doha", labelAr: "باراشوت مائي في الدوحة", href: "/experiences/parasailing-experience-in-doha" },
      { label: "Snow Theme Park (Snow Dunes)", labelAr: "مدينة الثلج سنودونز", href: "/experiences/snow-theme-park-qatar-snow-dunes" },
      { label: "Doha City Tour & Dhow Cruise", labelAr: "جولة المدينة ورحلة البوم", href: "/experiences/doha-city-tour-with-dhow-cruise-4-5-hours" },
    ],
  },
  {
    title: "Culture & Beyond Doha",
    titleAr: "التراث وجولات خارج الدوحة",
    items: [
      { label: "Sheikh Faisal Museum & Camel Track", labelAr: "متحف الشيخ فيصل وسباق الهجن", href: "/experiences/sheikh-faisal-museum-camel-track-tour" },
      { label: "Full Day Museum Tour", labelAr: "جولة متاحف قطر الكاملة", href: "/experiences/full-day-museum-tour-6-hours" },
      { label: "Museum of Illusions Doha", labelAr: "متحف الغموض بالدوحة", href: "/experiences/museum-of-illusions-doha" },
      { label: "Zubara North Coast & Kayaking", labelAr: "قلعة الزبارة والتجديف", href: "/experiences/zubara-north-coast-tour-with-kayaking-7-hours" },
      { label: "Dukhan West Coast Tour", labelAr: "جولة ساحل دخان وزكريت", href: "/experiences/dukhan-west-coast-tour-4-hours" },
      { label: "Panda House & Al Khor Zoo", labelAr: "بيت الباندا وحديقة الخور", href: "/experiences/panda-house-al-khor-with-zoo-tour-4-hours" },
      { label: "Purple Island Kayaking", labelAr: "تجديف جزيرة بن غنام", href: "/experiences/purple-island-kayaking-tour-4-hours" },
    ],
  },
];

export function Navbar() {
  const { currentCurrency, setCurrency } = useCurrency();
  const { totalCount, setIsCartOpen } = useCart();
  const { language, setLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExperiencesOpen, setMobileExperiencesOpen] = useState(false);
  const [mobileDestinationsOpen, setMobileDestinationsOpen] = useState(false);
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);
  const [expDropdownOpen, setExpDropdownOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const destRef = useRef<HTMLDivElement>(null);
  const expRef = useRef<HTMLDivElement>(null);
  const expCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const destCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const langCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHoverRef = useRef<"exp" | "dest" | "lang" | null>(null);

  const clearHoverTimers = () => {
    if (expCloseTimerRef.current) {
      clearTimeout(expCloseTimerRef.current);
      expCloseTimerRef.current = null;
    }
    if (destCloseTimerRef.current) {
      clearTimeout(destCloseTimerRef.current);
      destCloseTimerRef.current = null;
    }
    if (langCloseTimerRef.current) {
      clearTimeout(langCloseTimerRef.current);
      langCloseTimerRef.current = null;
    }
  };

  const openExpMenu = () => {
    clearHoverTimers();
    openedByHoverRef.current = "exp";
    setDestDropdownOpen(false);
    setLangMenuOpen(false);
    setExpDropdownOpen(true);
  };

  const scheduleCloseExpMenu = () => {
    if (expCloseTimerRef.current) clearTimeout(expCloseTimerRef.current);
    expCloseTimerRef.current = setTimeout(() => {
      setExpDropdownOpen(false);
      if (openedByHoverRef.current === "exp") openedByHoverRef.current = null;
    }, 280);
  };

  const openDestMenu = () => {
    clearHoverTimers();
    openedByHoverRef.current = "dest";
    setExpDropdownOpen(false);
    setLangMenuOpen(false);
    setDestDropdownOpen(true);
  };

  const scheduleCloseDestMenu = () => {
    if (destCloseTimerRef.current) clearTimeout(destCloseTimerRef.current);
    destCloseTimerRef.current = setTimeout(() => {
      setDestDropdownOpen(false);
      if (openedByHoverRef.current === "dest") openedByHoverRef.current = null;
    }, 280);
  };

  const openLangMenu = () => {
    clearHoverTimers();
    openedByHoverRef.current = "lang";
    setExpDropdownOpen(false);
    setDestDropdownOpen(false);
    setLangMenuOpen(true);
  };

  const scheduleCloseLangMenu = () => {
    if (langCloseTimerRef.current) clearTimeout(langCloseTimerRef.current);
    langCloseTimerRef.current = setTimeout(() => {
      setLangMenuOpen(false);
      if (openedByHoverRef.current === "lang") openedByHoverRef.current = null;
    }, 280);
  };

  useEffect(() => {
    return () => clearHoverTimers();
  }, []);

  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isHeroMode = isHomePage && !isScrolled;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (langRef.current && !langRef.current.contains(target)) {
        setLangMenuOpen(false);
      }
      if (destRef.current && !destRef.current.contains(target)) {
        setDestDropdownOpen(false);
      }
      if (expRef.current && !expRef.current.contains(target)) {
        setExpDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLangMenuOpen(false);
        setDestDropdownOpen(false);
        setExpDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    if (langMenuOpen || destDropdownOpen || expDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [langMenuOpen, destDropdownOpen, expDropdownOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* 
        Pure Glassmorphism Navigation Bar
        No opaque white background — only frosted translucent glass with backdrop blur 
      */}
      <header
        className={`fixed inset-x-0 top-0 z-[90] transition-all duration-300 ${
          isHeroMode
            ? "bg-[#131B3A]/45 backdrop-blur-xl border-b border-white/15 shadow-[0_4px_24px_0_rgba(19,27,58,0.22)] py-1.5 sm:py-2 lg:py-2 text-white"
            : "bg-white/95 backdrop-blur-2xl border-b border-slate-200/80 shadow-[0_4px_20px_rgba(29,38,75,0.06)] py-1.5 sm:py-2 text-[#1D264B]"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-10 flex items-center justify-between gap-2 relative">
          {/* 1. LEFT: Brand Logo */}
          <Link href="/" className="shrink-0 flex items-center gap-2 group">
            <div className="relative h-12 sm:h-14 md:h-14 lg:h-16 w-40 sm:w-48 md:w-52 lg:w-64">
              <Image
                src="/brand/logo-blue.png"
                alt="GottQatar"
                fill
                priority
                className={`object-contain object-left rtl:object-right transition-transform duration-300 scale-[1.15] sm:scale-[1.2] md:scale-[1.2] lg:scale-[1.25] origin-left rtl:origin-right group-hover:scale-[1.3] ${
                  isHeroMode
                    ? "brightness-0 invert drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
                    : ""
                }`}
              />
            </div>
          </Link>

          {/* 2. CENTER: Menu Items (Home, Experiences, Destinations, About) */}
          <nav
            className="hidden md:flex items-center gap-4 lg:gap-7 xl:gap-9 text-xs lg:text-[13.5px] xl:text-[14.5px]"
            aria-label="Primary"
          >
            {/* Menu 0: Home */}
            <Link
              href="/"
              className={`font-semibold text-[13.5px] lg:text-[14.5px] transition-colors cursor-pointer ${
                isHomePage
                  ? isHeroMode
                    ? "text-cyan-300 font-bold drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                    : "text-[#0097CA] font-bold"
                  : isHeroMode
                  ? "text-white/90 hover:text-cyan-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                  : "text-black hover:text-[#0097CA]"
              }`}
            >
              {language === "ar" ? "الرئيسية" : "Home"}
            </Link>

            {/* Menu 1: Experiences (with Mega-Dropdown) */}
            <div
              ref={expRef}
              className="static py-3 -my-3"
              onMouseEnter={openExpMenu}
              onMouseMove={() => {
                if (!expDropdownOpen) openExpMenu();
              }}
              onMouseLeave={scheduleCloseExpMenu}
            >
              <Link
                href="/experiences"
                onClick={() => {
                  clearHoverTimers();
                  setDestDropdownOpen(false);
                  setLangMenuOpen(false);
                  setExpDropdownOpen(false);
                  openedByHoverRef.current = null;
                }}
                className={`font-semibold text-[13.5px] lg:text-[14.5px] transition-colors inline-flex items-center gap-1.5 cursor-pointer py-1 ${
                  pathname.startsWith("/experiences")
                    ? isHeroMode
                      ? "text-cyan-300 font-bold drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                      : "text-[#0097CA] font-bold"
                    : isHeroMode
                    ? "text-white/90 hover:text-cyan-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                    : "text-[#1D264B] hover:text-[#0097CA]"
                }`}
                aria-expanded={expDropdownOpen}
              >
                <span>{language === "ar" ? "تجارب" : "Experiences"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${
                    expDropdownOpen ? "rotate-180 text-[#0097CA]" : ""
                  }`}
                />
              </Link>

              {expDropdownOpen && (
                <div
                  onMouseEnter={openExpMenu}
                  onMouseLeave={scheduleCloseExpMenu}
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-0 z-[100] w-[1060px] max-w-[calc(100vw-32px)]"
                >
                  {/* Invisible hover bridge extending over header padding so cursor never hits a dead-zone */}
                  <div className="absolute -top-4 inset-x-0 h-5" aria-hidden="true" />
                  <div className="relative bg-white rounded-b-2xl rounded-t-xl shadow-[0_24px_60px_rgba(19,27,58,0.18)] border border-slate-200 px-5 pt-4 pb-5 sm:px-6 sm:pt-4 sm:pb-6 text-[#1D264B] max-h-[82vh] overflow-y-auto">
                    {/* 4 Column Layout: Qatar Experiences */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                      {EXPERIENCES_DROPDOWN_SECTIONS.map((sec) => (
                        <div key={sec.title} className="space-y-1.5 min-w-0">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#0097CA] pb-2 border-b border-gray-100 flex items-center gap-1.5 whitespace-normal">
                            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#0097CA]" />
                            <span className="truncate">{language === "ar" ? sec.titleAr : sec.title}</span>
                          </div>
                          <ul className="space-y-0.5">
                            {sec.items.map((item) => (
                              <li key={item.label}>
                                <Link
                                  href={item.href}
                                  onClick={() => setExpDropdownOpen(false)}
                                  className="block px-2.5 py-1.5 rounded-lg text-xs font-semibold text-black hover:bg-black/[0.04] hover:text-[#0097CA] transition-colors leading-snug break-words"
                                >
                                  {language === "ar" ? item.labelAr : item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="mt-4 pt-3.5 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-xs text-[#808283] font-medium hidden sm:inline">
                        {language === "ar"
                          ? "27 تجربة قطرية منسقة ومعتمدة رسمياً"
                          : "27 official curated Qatar tours & experiences"}
                      </span>
                      <Link
                        href="/experiences"
                        onClick={() => setExpDropdownOpen(false)}
                        className="text-xs font-bold text-[#0097CA] hover:text-[#007EA8] flex items-center gap-1 group transition-colors ms-auto sm:ms-0"
                      >
                        <span>
                          {language === "ar"
                            ? "عرض جميع الـ 27 جولة"
                            : "View all 27 experiences"}
                        </span>
                        <span className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Menu 2: Destinations (with Dropdown) */}
            <div
              ref={destRef}
              className="relative py-3 -my-3"
              onMouseEnter={openDestMenu}
              onMouseMove={() => {
                if (!destDropdownOpen) openDestMenu();
              }}
              onMouseLeave={scheduleCloseDestMenu}
            >
              <button
                type="button"
                onClick={() => {
                  clearHoverTimers();
                  setExpDropdownOpen(false);
                  setLangMenuOpen(false);
                  if (openedByHoverRef.current === "dest" && destDropdownOpen) {
                    openedByHoverRef.current = null;
                    return;
                  }
                  openedByHoverRef.current = null;
                  setDestDropdownOpen((prev) => !prev);
                }}
                className={`font-semibold text-[13.5px] lg:text-[14.5px] transition-colors inline-flex items-center gap-1.5 cursor-pointer py-1 ${
                  isHeroMode
                    ? "text-white/90 hover:text-cyan-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                    : "text-[#1D264B] hover:text-[#0097CA]"
                }`}
                aria-expanded={destDropdownOpen}
              >
                <span>{language === "ar" ? "وجهات" : "Destinations"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${
                    destDropdownOpen ? "rotate-180 text-[#0097CA]" : ""
                  }`}
                />
              </button>

              {destDropdownOpen && (
                <div
                  onMouseEnter={openDestMenu}
                  onMouseLeave={scheduleCloseDestMenu}
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-0.5 z-[100]"
                  style={{ width: "min(400px, 92vw)" }}
                >
                  <div className="absolute -top-3 inset-x-0 h-4" aria-hidden="true" />
                  <div className="relative bg-white rounded-2xl shadow-[0_24px_60px_rgba(19,27,58,0.18)] border border-slate-200 p-3 text-[#1D264B]">
                    <div className="grid grid-cols-2 gap-1">
                      {DESTINATION_LIST.map((dest) => (
                        <Link
                          key={dest.name}
                          href={`/experiences?destination=${encodeURIComponent(dest.destinationParam)}`}
                          onClick={() => setDestDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-black hover:bg-black/[0.04] hover:text-[#0097CA] transition-colors group"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#0097CA] shrink-0" />
                          <span className="truncate">
                            {language === "ar" ? dest.nameAr : dest.name}
                          </span>
                        </Link>
                      ))}
                    </div>

                    {/* Bottom CTA for Destinations */}
                    <div className="mt-2 pt-2.5 border-t border-gray-100 px-2 flex items-center justify-between text-xs font-bold text-[#0097CA]">
                      <Link
                        href="/experiences"
                        onClick={() => setDestDropdownOpen(false)}
                        className="flex items-center gap-1 hover:text-[#007EA8] group transition-colors"
                      >
                        <span>
                          {language === "ar"
                            ? "جميع الوجهات في التجارب"
                            : "All destinations in Experiences"}
                        </span>
                        <span className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Menu 3: Reviews */}
            <Link
              href="/reviews"
              className={`font-semibold text-[13.5px] lg:text-[14.5px] transition-colors cursor-pointer ${
                pathname === "/reviews"
                  ? isHeroMode
                    ? "text-cyan-300 font-bold drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                    : "text-[#0097CA] font-bold"
                  : isHeroMode
                  ? "text-white/90 hover:text-cyan-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                  : "text-black hover:text-[#0097CA]"
              }`}
            >
              {language === "ar" ? "التقييمات" : "Reviews"}
            </Link>

            {/* Menu 4: About */}
            <Link
              href="/about"
              className={`font-semibold text-[13.5px] lg:text-[14.5px] transition-colors cursor-pointer ${
                pathname === "/about"
                  ? isHeroMode
                    ? "text-cyan-300 font-bold drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                    : "text-[#0097CA] font-bold"
                  : isHeroMode
                  ? "text-white/90 hover:text-cyan-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                  : "text-black hover:text-[#0097CA]"
              }`}
            >
              {language === "ar" ? "عن جوّ قطر" : "About"}
            </Link>
          </nav>

          {/* 3. RIGHT: Language / Currency Toggle & Cart Button */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3 shrink-0">
            {/* Language & Currency Glass Pill Switcher */}
            <div
              ref={langRef}
              className="relative py-2 -my-2"
              onMouseEnter={openLangMenu}
              onMouseMove={() => {
                if (!langMenuOpen) openLangMenu();
              }}
              onMouseLeave={scheduleCloseLangMenu}
            >
              <button
                type="button"
                onClick={() => {
                  clearHoverTimers();
                  setExpDropdownOpen(false);
                  setDestDropdownOpen(false);
                  if (openedByHoverRef.current === "lang" && langMenuOpen) {
                    openedByHoverRef.current = null;
                    return;
                  }
                  openedByHoverRef.current = null;
                  setLangMenuOpen((prev) => !prev);
                }}
                className={`inline-flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-[12px] font-bold rounded-full px-2.5 sm:px-3.5 py-1.5 sm:py-2 transition-all cursor-pointer backdrop-blur-xl whitespace-nowrap ${
                  isHeroMode
                    ? "bg-white/12 hover:bg-white/20 text-white border border-white/25 shadow-[0_4px_16px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.25)]"
                    : "bg-black/[0.06] hover:bg-black/[0.1] text-[#1D264B] border border-black/15 shadow-xs"
                }`}
                title="Switch Language / Currency"
              >
                <Globe className={`w-3.5 h-3.5 ${isHeroMode ? "text-cyan-300" : "text-[#0097CA]"}`} />
                <span className="uppercase tracking-wider font-bold">
                  {language.toUpperCase()} <span className="hidden sm:inline">· {currentCurrency.code}</span>
                </span>
                <ChevronDown
                  className={`w-3 h-3 opacity-70 transition-transform duration-200 ${
                    langMenuOpen ? "rotate-180 text-[#0097CA]" : ""
                  }`}
                />
              </button>

              {/* Language & Currency Popup Dropdown */}
              {langMenuOpen && (
                <div
                  onMouseEnter={openLangMenu}
                  onMouseLeave={scheduleCloseLangMenu}
                  className="absolute right-0 rtl:right-auto rtl:left-0 top-full pt-0.5 z-[100]"
                >
                  <div className="absolute -top-3 inset-x-0 h-4" aria-hidden="true" />
                  <div className="relative w-[300px] sm:w-[380px] max-w-[92vw] max-h-[80vh] overflow-y-auto bg-white rounded-2xl shadow-[0_24px_60px_rgba(19,27,58,0.18)] border border-slate-200 p-4 sm:p-5 space-y-4 text-[#1D264B]">
                  {/* Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-gray-200/80">
                    <div>
                      <h4 className="text-sm font-bold text-black tracking-tight">
                        {language === "ar" ? "اللغة والعملة" : "Language & currency"}
                      </h4>
                      <p className="text-[11px] text-gray-500">
                        {language === "ar" ? "اختر لغتك وعملتك المفضلة" : "Select your preferred language & currency"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLangMenuOpen(false)}
                      className="text-gray-400 hover:text-black p-1 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Section 1: Languages */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#0097CA] mb-2">
                      {language === "ar" ? "اللغة" : "Language"}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { code: "en", name: "English", english: "English", flag: "🇬🇧" },
                        { code: "ar", name: "العربية", english: "Arabic", flag: "🇶🇦" }
                      ].map((langItem) => {
                        const isSelected = language === langItem.code;
                        return (
                          <button
                            key={langItem.code}
                            type="button"
                            onClick={() => {
                              setLanguage(langItem.code as Language);
                              setLangMenuOpen(false);
                            }}
                            className={`flex items-center gap-2 p-2.5 rounded-xl text-left rtl:text-right border transition-all cursor-pointer ${
                              isSelected
                                ? "bg-[#0097CA] text-white border-[#0097CA] shadow-sm"
                                : "bg-gray-50/80 hover:bg-gray-100 text-black border-gray-200/60"
                            }`}
                          >
                            <span className="text-xl leading-none">{langItem.flag}</span>
                            <div className="flex-1 min-w-0">
                              <span className={`block text-xs font-bold leading-tight ${isSelected ? "text-white" : "text-black"}`}>
                                {langItem.name}
                              </span>
                              <span className={`block text-[10px] leading-tight ${isSelected ? "text-white/80" : "text-gray-400"}`}>
                                {langItem.english}
                              </span>
                            </div>
                            {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-white" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section 2: Currencies */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#0097CA] mb-2">
                      {language === "ar" ? "العملة" : "Currency"}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { code: "AED", symbol: "د.إ", name: "UAE Dirham", nameAr: "درهم إماراتي" },
                        { code: "USD", symbol: "$", name: "US Dollar", nameAr: "دولار أمريكي" },
                        { code: "EUR", symbol: "€", name: "Euro", nameAr: "يورو" }
                      ].map((curr) => {
                        const isSelected = currentCurrency.code === curr.code;
                        return (
                          <button
                            key={curr.code}
                            type="button"
                            onClick={() => {
                              setCurrency(curr.code as "AED" | "USD" | "EUR");
                              setLangMenuOpen(false);
                            }}
                            className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                              isSelected
                                ? "bg-[#0097CA] text-white border-[#0097CA] shadow-xs"
                                : "bg-gray-50/80 hover:bg-gray-100 text-black border-gray-200/60"
                            }`}
                          >
                            <div className="flex items-center justify-center gap-1">
                              <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                                isSelected ? "bg-white/20 text-white" : "bg-gray-200/70 text-black"
                              }`}>
                                {curr.symbol}
                              </span>
                              <span className={`block text-xs font-bold leading-tight ${isSelected ? "text-white" : "text-black"}`}>
                                {curr.code}
                              </span>
                            </div>
                            <span className={`block text-[9.5px] mt-1 leading-tight truncate ${isSelected ? "text-white/85" : "text-gray-400"}`}>
                              {language === "ar" ? curr.nameAr : curr.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
                </div>
              )}
            </div>

            {/* Book Custom Tour CTA Button */}
            <Link
              href="/custom-tour"
              className={`hidden sm:inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] font-bold rounded-full px-3.5 py-2 transition-all whitespace-nowrap shadow-sm ${
                isHeroMode
                  ? "bg-[#00A3C4] hover:bg-[#0284C7] text-white border border-cyan-300/30"
                  : "bg-[#00A3C4] hover:bg-[#0A1E3F] text-white"
              }`}
            >
              <span>{language === "ar" ? "احجز جولة مخصصة" : "Book Custom Tour"}</span>
            </Link>

            {/* Cart Button with Count Badge */}
            <button
              onClick={() => setIsCartOpen(true)}
              className={`relative p-2 sm:p-2.5 rounded-full transition-all cursor-pointer backdrop-blur-xl shrink-0 ${
                isHeroMode
                  ? "bg-white/12 hover:bg-white/20 text-white border border-white/25 shadow-[0_4px_16px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.25)]"
                  : "bg-black/[0.06] hover:bg-black/[0.1] text-black border border-black/15 shadow-xs"
              }`}
              aria-label="View Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#0097CA] text-white text-[9px] sm:text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center animate-pulse shadow-sm">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-xl transition-all cursor-pointer shrink-0 ${
                isHeroMode
                  ? "text-white bg-white/10 hover:bg-white/20 border border-white/20"
                  : "text-black bg-black/[0.06] hover:bg-black/[0.1] border border-black/15"
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Glass Menu */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden backdrop-blur-2xl px-5 py-5 space-y-4 shadow-2xl animate-in fade-in duration-200 border-t max-h-[85vh] overflow-y-auto ${
              isHeroMode
                ? "bg-[#071F30]/95 border-white/15 text-white"
                : "bg-white/95 border-gray-200 text-black"
            }`}
          >
            <nav className="flex flex-col space-y-2">
              <Link
                href="/custom-tour"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 px-4 rounded-xl bg-[#00A3C4] hover:bg-[#0284C7] text-white text-sm font-bold shadow-sm transition-colors mb-1"
              >
                {language === "ar" ? "احجز جولة مخصصة" : "Book Custom Tour"}
              </Link>

              {/* Home */}
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-bold py-2 border-b transition-colors ${
                  isHomePage
                    ? isHeroMode
                      ? "text-cyan-300 border-white/20"
                      : "text-[#0097CA] border-gray-200"
                    : isHeroMode
                    ? "text-white hover:text-cyan-300 border-white/10"
                    : "text-black hover:text-[#0097CA] border-gray-100"
                }`}
              >
                {language === "ar" ? "الرئيسية" : "Home"}
              </Link>

              {/* Experiences with Clickable Link & Collapsible Submenu */}
              <div>
                <div
                  className={`w-full flex items-center justify-between text-base font-bold border-b ${
                    isHeroMode
                      ? "text-white border-white/10"
                      : "text-black border-gray-100"
                  }`}
                >
                  <Link
                    href="/experiences"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex-1 py-2 transition-colors ${
                      pathname.startsWith("/experiences")
                        ? isHeroMode
                          ? "text-cyan-300"
                          : "text-[#0097CA]"
                        : isHeroMode
                        ? "hover:text-cyan-300"
                        : "hover:text-[#0097CA]"
                    }`}
                  >
                    {language === "ar" ? "تجارب" : "Experiences"}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileExperiencesOpen(!mobileExperiencesOpen)}
                    aria-label={language === "ar" ? "تبديل قائمة التجارب" : "Toggle experiences submenu"}
                    aria-expanded={mobileExperiencesOpen}
                    className={`p-2 -me-2 cursor-pointer transition-colors ${
                      isHeroMode ? "hover:text-cyan-300" : "hover:text-[#0097CA]"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExperiencesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {mobileExperiencesOpen && (
                  <div className="py-2.5 ps-3 space-y-3 animate-in fade-in duration-150">
                    {EXPERIENCES_DROPDOWN_SECTIONS.map((sec) => (
                      <div key={sec.title} className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0097CA]">
                          {language === "ar" ? sec.titleAr : sec.title}
                        </span>
                        <div className="space-y-1 ps-1.5">
                          {sec.items.map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block text-xs font-semibold py-1 ${
                                isHeroMode
                                  ? "text-white/85 hover:text-cyan-300"
                                  : "text-black/85 hover:text-[#0097CA]"
                              }`}
                            >
                              {language === "ar" ? item.labelAr : item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                    <Link
                      href="/experiences"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0097CA] pt-1"
                    >
                      <span>
                        {language === "ar"
                          ? "عرض جميع التجارب"
                          : "View all experiences"}
                      </span>
                      <span>→</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Destinations with Collapsible Submenu */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileDestinationsOpen(!mobileDestinationsOpen)}
                  className={`w-full flex items-center justify-between text-base font-bold py-2 border-b ${
                    isHeroMode
                      ? "text-white hover:text-cyan-300 border-white/10"
                      : "text-black hover:text-[#0097CA] border-gray-100"
                  }`}
                >
                  <span>{language === "ar" ? "وجهات" : "Destinations"}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileDestinationsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileDestinationsOpen && (
                  <div className="grid grid-cols-2 gap-1.5 py-2.5 ps-2 animate-in fade-in duration-150">
                    {DESTINATION_LIST.map((dest) => (
                      <Link
                        key={dest.name}
                        href={`/experiences?destination=${encodeURIComponent(dest.destinationParam)}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-xs font-bold py-1 flex items-center gap-1.5 ${
                          isHeroMode
                            ? "text-white/85 hover:text-cyan-300"
                            : "text-black/85 hover:text-[#0097CA]"
                        }`}
                      >
                        <MapPin className="w-3 h-3 text-[#0097CA] shrink-0" />
                        <span className="truncate">
                          {language === "ar" ? dest.nameAr : dest.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Reviews */}
              <Link
                href="/reviews"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-bold py-2 border-b ${
                  isHeroMode
                    ? "text-white hover:text-cyan-300 border-white/10"
                    : "text-black hover:text-[#0097CA] border-gray-100"
                }`}
              >
                {language === "ar" ? "التقييمات" : "Reviews"}
              </Link>

              {/* About */}
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-bold py-2 border-b ${
                  isHeroMode
                    ? "text-white hover:text-cyan-300 border-white/10"
                    : "text-black hover:text-[#0097CA] border-gray-100"
                }`}
              >
                {language === "ar" ? "عن جوّ قطر" : "About"}
              </Link>
            </nav>

            <div
              className={`pt-3 border-t flex items-center justify-between ${
                isHeroMode ? "border-white/15" : "border-gray-200"
              }`}
            >
              <span
                className={`text-xs font-bold ${
                  isHeroMode ? "text-white/70" : "text-black/70"
                }`}
              >
                {language === "ar" ? "تبديل اللغة:" : "Switch Language:"}
              </span>
              <button
                type="button"
                onClick={() => {
                  setLanguage(language === "en" ? "ar" : "en");
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-[#0097CA] text-white text-xs font-bold cursor-pointer"
              >
                {language === "en" ? "العربية" : "English"}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Cart Drawer */}
      <CartDrawer />
    </>
  );
}
