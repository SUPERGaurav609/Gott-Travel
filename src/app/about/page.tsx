"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  Mail,
  Phone,
  Quote,
  Compass,
  ShieldCheck,
  HeartHandshake,
  Target,
  Eye,
  Award,
  ArrowRight
} from "lucide-react";

const CORE_VALUES = [
  {
    id: "authentic",
    eyebrow: "What we believe",
    eyebrowAr: "ما نؤمن به",
    title: "Authentic experiences",
    titleAr: "تجارب قطرية أصيلة",
    description:
      "Genuine local journeys that connect you with Qatar’s living heritage — from Souq Waqif and Katara to Bedouin hospitality in the desert.",
    descriptionAr:
      "تجارب محلية حقيقية تربطك بقلب وتراث قطر — من سوق واقف وكتارا إلى الضيافة البدوية الأصيلة في الصحراء.",
    image: "/images/tour_katara_cultural.jpg",
    alt: "Katara Cultural Village in Doha, Qatar",
    icon: Compass
  },
  {
    id: "sustainable",
    eyebrow: "What we believe",
    eyebrowAr: "ما نؤمن به",
    title: "Sustainable tourism",
    titleAr: "سياحة مستدامة ومسؤولة",
    description:
      "Responsible routes that protect UNESCO-recognized Khor Al Adaid dunes, coastal wildlife, and local communities for future generations.",
    descriptionAr:
      "مسارات مسؤولة تحافظ على محمية خور العديد الطبيعية والحياة البحرية وتدعم المجتمعات المحلية للأجيال القادمة.",
    image: "/images/desert_safari_sunrise.jpg",
    alt: "Khor Al Adaid Inland Sea natural reserve in Qatar",
    icon: ShieldCheck
  },
  {
    id: "customer",
    eyebrow: "What we believe",
    eyebrowAr: "ما نؤمن به",
    title: "Guest-first hospitality",
    titleAr: "العميل والضيافة أولاً",
    description:
      "From punctual hotel pickup to 24/7 WhatsApp support and hand-briefed guides, every detail is planned so you feel personally welcomed.",
    descriptionAr:
      "من الاستقبال الدقيق من الفندق وحتى الدعم المتواصل عبر واتساب والمرشدين المدربين، نهتم بكل تفصيل لتشعر بالترحيب الشخصي.",
    image: "/images/combo_dhow_cruise.jpg",
    alt: "Traditional Qatari wooden dhow cruising Doha Bay at sunset",
    icon: HeartHandshake
  }
];

export default function AboutPage() {
  const { language } = useLanguage();
  const isAr = language === "ar";

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFC] text-[#1D264B] font-sans">
      <Navbar />

      <main className="flex-1">
        {/* ==============================================================
            SECTION 1: VISUAL HERO HEADER (NAVY, SKY BLUE & WARM YELLOW)
            ============================================================== */}
        <section className="relative bg-[#131B3A] text-white overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-24">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Image
              src="/images/tour_doha_city_fullday.jpg"
              alt="Doha Corniche traditional wooden dhows and West Bay skyline"
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131B3A] via-[#131B3A]/75 to-[#131B3A]/60" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#131B3A]/95 via-[#1D264B]/65 to-transparent rtl:bg-gradient-to-l" />
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <span className="w-2 h-2 rounded-full bg-[#F5BA41]" />
                <span className="t-eyebrow text-white/95 tracking-[0.16em]">
                  {isAr ? "عن جوّ قطر · منذ 2010" : "ABOUT GOTT QATAR · EST. 2010"}
                </span>
              </div>

              <h1 className="t-hero-title text-3xl sm:text-4xl lg:text-[48px] font-bold text-white leading-[1.12] tracking-tight">
                {isAr ? (
                  <>
                    نُعرّف المسافرين على روح{" "}
                    <span className="text-[#F5BA41]">قطر</span> منذ عام 2010.
                  </>
                ) : (
                  <>
                    Sharing the heart of{" "}
                    <span className="text-[#F5BA41]">Qatar</span> with travelers since 2010.
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
                {isAr
                  ? "منذ عام 2010، بنينا فريقاً محلياً في الدوحة يجمع بين الشغف، المعرفة العميقة، والضيافة القطرية الأصيلة لصناعة ذكريات تدوم مدى الحياة."
                  : "Gott Qatar (Go for Organizing Tourist Trips) was founded in Doha with a simple promise: craft authentic, well-paced Qatar experiences led by local guides who care about every guest."}
              </p>
            </div>

            {/* 4 Key Heritage Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 pt-2">
              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 sm:p-5">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#F5BA41]">2010</div>
                <div className="text-xs sm:text-sm font-semibold text-white mt-1">
                  {isAr ? "تأسست في الدوحة" : "Founded in Doha"}
                </div>
                <div className="text-[11px] text-white/70 mt-0.5">
                  {isAr ? "أكثر من 15 عاماً من الخبرة" : "15+ years local operation"}
                </div>
              </div>

              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 sm:p-5">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#38A9E6]">27</div>
                <div className="text-xs sm:text-sm font-semibold text-white mt-1">
                  {isAr ? "تجارب قطرية مختارة" : "Curated Qatar Tours"}
                </div>
                <div className="text-[11px] text-white/70 mt-0.5">
                  {isAr ? "صحراء، مدينة، وبحر" : "Desert, city, culture & sea"}
                </div>
              </div>

              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 sm:p-5">
                <div className="text-2xl sm:text-3xl font-extrabold text-white">50K+</div>
                <div className="text-xs sm:text-sm font-semibold text-white mt-1">
                  {isAr ? "مسافر من حول العالم" : "International Guests"}
                </div>
                <div className="text-[11px] text-white/70 mt-0.5">
                  {isAr ? "ذكريات لا تُنسى" : "Hosted across Qatar"}
                </div>
              </div>

              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 sm:p-5">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#F5BA41]">4.95★</div>
                <div className="text-xs sm:text-sm font-semibold text-white mt-1">
                  {isAr ? "تقييم الضيوف" : "Verified Guest Rating"}
                </div>
                <div className="text-[11px] text-white/70 mt-0.5">
                  {isAr ? "عبر جوجل ومنصات السفر" : "Across Google & reviews"}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 2: OUR STORY & VISUAL COLLAGE
            ============================================================== */}
        <section className="bg-white py-14 lg:py-20 border-b border-slate-200/80">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
              {/* Story Text */}
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#38A9E6]" />
                  <p className="t-eyebrow text-[#0097CA]">
                    {isAr ? "قصتنا وهويتنا" : "OUR STORY"}
                  </p>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#1D264B] leading-tight tracking-tight">
                  {isAr
                    ? "فريق محلي يدير كل رحلة بنفسه — من كثبان سيلين إلى أزقة سوق واقف."
                    : "Built in Doha by guides, drivers, and storytellers who know every corner of Qatar."}
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {isAr
                    ? "بدأنا رحلتنا بشغف بسيط: أن نجعل كل زائر يشعر وكأنه ضيف مرحب به في بيتنا لا مجرد سائح عابر. نختار مساراتنا بعناية، نجهز مركبات الدفع الرباعي وفق أعلى معايير السلامة، ونرافق ضيوفنا في كل خطوة."
                    : "What began in 2010 as a hands-on guiding operation has grown into one of Doha’s most trusted experience specialists. Unlike impersonal aggregator marketplaces, we manage our own desert fleet, brief our own guides, and coordinate every pickup directly."}
                </p>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {isAr
                    ? "سواء كنت في توقف سريع بمطار حمد الدولي أو في عطلة عائلية كاملة، نصمم لك جدولاً متوازناً يجمع بين المغامرة، الثقافة، والراحة."
                    : "Whether you have a 4-hour layover in Doha or a week-long family holiday, our team tailors pacing around sunset light, weather, and your personal interests."}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/experiences"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1D264B] hover:bg-[#131B3A] text-white text-xs sm:text-sm font-bold shadow-sm transition-all"
                  >
                    <span>{isAr ? "استكشف تجاربنا" : "Explore our experiences"}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#EAF6FD] hover:bg-[#38A9E6] text-[#1D264B] hover:text-white text-xs sm:text-sm font-bold transition-all"
                  >
                    <span>{isAr ? "تواصل مع فريقنا" : "Talk to our Doha team"}</span>
                  </Link>
                </div>
              </div>

              {/* Photo Collage */}
              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-lg border border-slate-200/80">
                    <Image
                      src="/images/desert_safari_halfday.jpg"
                      alt="Gott Qatar 4x4 Land Cruiser dune bashing in Qatar desert"
                      fill
                      sizes="(min-width: 1024px) 24vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="rounded-2xl bg-[#FEF8E8] border border-[#F5BA41]/45 p-4 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#F5BA41] text-[#131B3A] flex items-center justify-center shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#1D264B]">
                        {isAr ? "معتمدون وموثوقون" : "Licensed Operator"}
                      </div>
                      <div className="text-[11px] text-slate-600">
                        {isAr ? "فريق ومركبات مرخصة" : "Certified Doha guides"}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-6">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg border border-slate-200/80">
                    <Image
                      src="/images/tour_doha_express.jpg"
                      alt="Souq Waqif traditional spice stalls and Doha skyline"
                      fill
                      sizes="(min-width: 1024px) 24vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg border border-slate-200/80">
                    <Image
                      src="/images/tour_lusail_city.jpg"
                      alt="Lusail Marina and Katara Towers in Qatar"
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
            SECTION 3: CORE VALUES (PHOTO-RICH 3-CARD GRID)
            ============================================================== */}
        <section className="bg-[#F4F8FB] py-14 lg:py-20 border-b border-slate-200/80">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F5BA41]" />
                <p className="t-eyebrow text-[#0097CA]">
                  {isAr ? "مبادئنا" : "OUR PILLARS"}
                </p>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1D264B]">
                {isAr ? "ما الذي يميز كل رحلة معنا" : "What guides every journey we run"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CORE_VALUES.map((val) => {
                const IconComponent = val.icon;
                return (
                  <div
                    key={val.id}
                    className="group rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-xs hover:shadow-xl hover:border-[#38A9E6]/60 transition-all duration-300 flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={val.image}
                        alt={val.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#131B3A]/45 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 rtl:left-auto rtl:right-3 w-10 h-10 rounded-xl bg-white/95 text-[#0097CA] shadow-md flex items-center justify-center">
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="p-6 space-y-2.5 flex-1">
                      <p className="t-eyebrow text-[#0097CA]">
                        {isAr ? val.eyebrowAr : val.eyebrow}
                      </p>
                      <h3 className="text-lg font-bold text-[#1D264B] leading-snug">
                        {isAr ? val.titleAr : val.title}
                      </h3>
                      <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                        {isAr ? val.descriptionAr : val.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 4: MISSION & VISION (VISUAL SPLIT)
            ============================================================== */}
        <section className="bg-white py-14 lg:py-20 border-b border-slate-200/80">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-12 items-center">
              {/* Visual Desert Camp Image */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-xl border border-slate-200/80">
                <Image
                  src="/images/desert_safari_overnight.jpg"
                  alt="Traditional Arabian desert camp under the stars in Qatar"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131B3A]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-slate-200/80 shadow-md">
                  <p className="text-xs font-bold text-[#1D264B]">
                    {isAr
                      ? "ضيافة عربية تجمع الأصالة بالراحة الحديثة"
                      : "Traditional Arabian warmth paired with modern comfort"}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    {isAr
                      ? "مخيمات صحراوية مجهزة وتجارب مصممة للعائلات والمسافرين"
                      : "Private & small-group itineraries tailored around every traveler."}
                  </p>
                </div>
              </div>

              {/* Mission & Vision Cards */}
              <div className="space-y-5">
                <div className="rounded-2xl border border-slate-200/90 bg-[#FAFBFC] p-6 sm:p-7 space-y-3">
                  <div className="inline-flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#EAF6FD] text-[#0097CA] flex items-center justify-center">
                      <Target className="w-4 h-4" />
                    </div>
                    <h2 className="text-xl font-bold text-[#1D264B]">
                      {isAr ? "رسالتنا" : "Our mission"}
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {isAr
                      ? "جعل تجربة السفر والاستكشاف في قطر متاحة، أصيلة، وملهمة لكل ضيف — مع تنظيم سلس يزيل كل عناء التخطيط."
                      : "To make discovering Qatar effortless, authentic, and deeply memorable for every traveler through transparent pricing, attentive guides, and local insight."}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-[#FAFBFC] p-6 sm:p-7 space-y-3">
                  <div className="inline-flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#FEF8E8] text-[#D99B16] flex items-center justify-center">
                      <Eye className="w-4 h-4" />
                    </div>
                    <h2 className="text-xl font-bold text-[#1D264B]">
                      {isAr ? "رؤيتنا" : "Our vision"}
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {isAr
                      ? "نؤمن بعالم تقرّب فيه الرحلات بين الثقافات والشعوب. هدفنا أن نكون الجسر الأول الذي يعرّف العالم على جمال قطر وصحرائها وتراثها الحي."
                      : "We believe in a world connected through shared discovery. Exploring new horizons builds understanding across cultures — and our purpose is to showcase Qatar’s beauty with pride and care."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 5: FOUNDER & CEO QUOTE SECTION (DARK NAVY #1D264B)
            ============================================================== */}
        <section className="bg-[#1D264B] text-white py-14 lg:py-22">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-12 items-center">
              {/* Quote Column */}
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15">
                  <Quote className="w-3.5 h-3.5 text-[#F5BA41]" />
                  <span className="t-eyebrow text-[#FAD375] tracking-wider">
                    {isAr ? "كلمة المؤسس" : "FOUNDER’S MESSAGE"}
                  </span>
                </div>

                <blockquote className="font-display text-xl sm:text-2xl lg:text-[27px] font-semibold leading-[1.42] text-white">
                  {isAr
                    ? "“الشيء الأهم على الإطلاق هو أن تستمتع بما تفعله. عندما بدأت عملي الأول في استقبال الضيوف وتعريفهم بجمال هذا البلد، أحببت كل تفصيل في هذه الرحلة. ومن هنا كان من الطبيعي أن نبني شركة تصنع ذكريات لا تُنسى لآلاف المسافرين من كل أنحاء العالم.”"
                    : "“The most important thing is to enjoy what you do. When I first started welcoming travelers and sharing the beauty of our region, I loved every part of creating unforgettable days for our guests. That’s why it was natural to build a company that delivers that same warmth and care — at scale, for thousands of guests.”"}
                </blockquote>

                {/* Founder Signature */}
                <div className="pt-2 flex items-center gap-3.5">
                  <span className="inline-flex w-12 h-12 items-center justify-center rounded-full bg-[#F5BA41] text-[#131B3A] font-display font-extrabold text-sm tracking-wide shadow-md shrink-0">
                    AAM
                  </span>
                  <div>
                    <p className="font-body font-bold text-base text-white">
                      {isAr ? "السيد علاء الدين المأمون" : "Mr. Alauddin Al Mamun"}
                    </p>
                    <p className="font-body text-xs text-[#38A9E6] font-semibold">
                      {isAr ? "المؤسس والرئيس التنفيذي" : "Founder and CEO"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Visual Frame */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl border border-white/15">
                <Image
                  src="/images/desert_safari_sunset.jpg"
                  alt="Traditional Arabian hospitality in the Qatar desert at sunset"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131B3A]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-white">
                    {isAr ? "جوّ قطر · منذ 2010" : "Gott Qatar · Doha, Qatar"}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#F5BA41] text-[#131B3A] font-bold text-[11px]">
                    {isAr ? "ضيفنا أولاً" : "Hospitality First"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 6: CAREERS & CONTACT CTA CARD
            ============================================================== */}
        <section className="bg-white border-t border-slate-200/80 py-14 lg:py-18">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="rounded-3xl border border-slate-200/90 bg-[#F4F8FB] shadow-sm p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-[620px] space-y-2">
                <div className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#38A9E6]" />
                  <p className="t-eyebrow text-[#0097CA]">
                    {isAr ? "تواصل معنا أو انضم إلينا" : "CAREERS & DIRECT SUPPORT"}
                  </p>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#1D264B] leading-snug">
                  {isAr
                    ? "هل تخطط لرحلة خاصة أو ترغب بالانضمام لفريق جوّ قطر؟"
                    : "Planning a custom Qatar trip or curious about joining Gott Qatar?"}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  {isAr
                    ? "فريقنا في الدوحة متاح للرد على استفساراتكم السياحية والمهنية بسرعة واهتمام."
                    : "Our Doha team responds promptly to bespoke group inquiries, partner requests, and career questions."}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href="mailto:support@gottqatar.com"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0097CA] hover:bg-[#1D264B] text-white font-semibold text-xs sm:text-sm px-6 h-[44px] transition-colors shadow-sm"
                >
                  <Mail className="w-4 h-4" />
                  <span>{isAr ? "راسلنا عبر البريد" : "Email us"}</span>
                </a>
                <a
                  href="tel:+97444574140"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white hover:border-[#0097CA] hover:text-[#0097CA] text-[#1D264B] font-semibold text-xs sm:text-sm px-6 h-[44px] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>+974 4457 4140</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
