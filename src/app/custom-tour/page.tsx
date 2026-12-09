"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import siteConfig from "@/data/site_config.json";
import {
  Compass,
  Calendar,
  Users,
  MapPin,
  Sparkles,
  Check,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Phone,
  Mail,
  MessageCircle,
  Plus,
  Minus,
  ArrowRight,
  Plane,
  Car,
  Star,
} from "lucide-react";

const INTEREST_OPTIONS = [
  {
    id: "desert",
    label: "Desert Safari & Inland Sea",
    labelAr: "سفاري الصحراء وخور العديد",
  },
  {
    id: "doha-city",
    label: "Doha City & Souq Waqif",
    labelAr: "جولة الدوحة وسوق واقف",
  },
  {
    id: "lusail",
    label: "Lusail & Modern Skyline",
    labelAr: "لوسيل والأبراج الحديثة",
  },
  {
    id: "culture",
    label: "Museums & Katara Heritage",
    labelAr: "المتاحف وقرية كتارا",
  },
  {
    id: "sea",
    label: "Dhow Cruise & Water Sports",
    labelAr: "رحلة البوم والرياضات البحرية",
  },
  {
    id: "island",
    label: "Banana Island & Luxury Resorts",
    labelAr: "جزيرة البنانا والمنتجعات الفاخرة",
  },
  {
    id: "stopover",
    label: "Airport Layover / Transit Tour",
    labelAr: "جولة ترانزيت من مطار حمد",
  },
  {
    id: "corporate",
    label: "Corporate / VIP Group Event",
    labelAr: "فعاليات الشركات والمجموعات",
  },
];

const TRIP_STYLES = [
  {
    id: "private-luxury",
    title: "Private & Luxury",
    titleAr: "خاص وفاخر",
    desc: "Dedicated 4x4 & personal guide",
    descAr: "سيارة دفع رباعي خاصة ومرشد مخصص",
  },
  {
    id: "family",
    title: "Family Friendly",
    titleAr: "مناسب للعائلات",
    desc: "Relaxed pace for all ages",
    descAr: "وتيرة مريحة مناسبة لجميع الأعمار",
  },
  {
    id: "adventure",
    title: "Adventure & Thrills",
    titleAr: "مغامرة وإثارة",
    desc: "Dune bashing, ATVs & waterparks",
    descAr: "تطعيس، دراجات صحراوية وحدائق مائية",
  },
  {
    id: "heritage",
    title: "Culture & Heritage",
    titleAr: "ثقافة وتراث",
    desc: "Souqs, forts & local history",
    descAr: "الأسواق التراثية والقلاع والتاريخ",
  },
];

const DURATION_OPTIONS = [
  { id: "half-day", label: "Half Day (3–5 hrs)", labelAr: "نصف يوم (3–5 ساعات)" },
  { id: "full-day", label: "Full Day (6–9 hrs)", labelAr: "يوم كامل (6–9 ساعات)" },
  { id: "overnight", label: "Overnight Desert Camp", labelAr: "مبيت في المخيم الصحراوي" },
  { id: "2-3-days", label: "2–3 Days Qatar Pass", labelAr: "يومان إلى 3 أيام" },
  { id: "4-plus-days", label: "4+ Days Tailor-Made", labelAr: "4 أيام فأكثر" },
];

const PICKUP_OPTIONS = [
  { id: "hotel", label: "Doha Hotel / Residence", labelAr: "فندق أو سكن في الدوحة" },
  { id: "airport", label: "Hamad International Airport (DOH)", labelAr: "مطار حمد الدولي (DOH)" },
  { id: "cruise", label: "Doha Cruise Terminal", labelAr: "ميناء الدوحة للرحلات البحرية" },
];

export default function CustomTourPage() {
  const { language } = useLanguage();
  const isAr = language === "ar";

  // Builder state
  const [selectedInterests, setSelectedInterests] = useState<string[]>(["desert", "doha-city"]);
  const [tripStyle, setTripStyle] = useState<string>("private-luxury");
  const [duration, setDuration] = useState<string>("full-day");
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [adults, setAdults] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(0);
  const [pickupType, setPickupType] = useState<string>("hotel");
  const [pickupDetails, setPickupDetails] = useState<string>("");
  const [vehicleTier, setVehicleTier] = useState<string>("Private 4x4 Land Cruiser");

  // Contact state
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  // Submission state
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedInterestLabels = useMemo(() => {
    return INTEREST_OPTIONS.filter((opt) => selectedInterests.includes(opt.id)).map((opt) =>
      isAr ? opt.labelAr : opt.label
    );
  }, [selectedInterests, isAr]);

  const selectedStyleObj = TRIP_STYLES.find((s) => s.id === tripStyle) || TRIP_STYLES[0];
  const selectedDurationObj =
    DURATION_OPTIONS.find((d) => d.id === duration) || DURATION_OPTIONS[1];
  const selectedPickupObj =
    PICKUP_OPTIONS.find((p) => p.id === pickupType) || PICKUP_OPTIONS[0];

  const whatsappHref = useMemo(() => {
    const digits = siteConfig.whatsapp.replace(/\D/g, "");
    const summaryLines = [
      isAr ? "مرحباً جوّ قطر، أرغب في تصميم جولة مخصصة:" : "Hello GottQatar, I would like a custom tour quote:",
      `${isAr ? "الاسم" : "Name"}: ${fullName || "-"}`,
      `${isAr ? "الاهتمامات" : "Interests"}: ${selectedInterestLabels.join(", ") || "-"}`,
      `${isAr ? "الأسلوب" : "Style"}: ${isAr ? selectedStyleObj.titleAr : selectedStyleObj.title}`,
      `${isAr ? "المدة" : "Duration"}: ${isAr ? selectedDurationObj.labelAr : selectedDurationObj.label}`,
      `${isAr ? "التاريخ" : "Date"}: ${preferredDate || (isAr ? "مرن" : "Flexible")}`,
      `${isAr ? "المسافرون" : "Travelers"}: ${adults} Adults${childrenCount > 0 ? `, ${childrenCount} Children` : ""}`,
      `${isAr ? "الاستقبال" : "Pickup"}: ${isAr ? selectedPickupObj.labelAr : selectedPickupObj.label}${pickupDetails ? ` (${pickupDetails})` : ""}`,
      notes ? `${isAr ? "ملاحظات" : "Notes"}: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${digits}?text=${encodeURIComponent(summaryLines)}`;
  }, [
    isAr,
    fullName,
    selectedInterestLabels,
    selectedStyleObj,
    selectedDurationObj,
    preferredDate,
    adults,
    childrenCount,
    selectedPickupObj,
    pickupDetails,
    notes,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setSubmittedRef(`GOTT-CUSTOM-${randomCode}`);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setNotes("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFC] text-[#1D264B] font-sans">
      <Navbar />

      <main className="flex-1">
        {/* ==============================================================
            SECTION 1: BRAND HERO HEADER
            ============================================================== */}
        <section className="relative bg-[#131B3A] text-white overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Image
              src="/images/desert_safari_sunset.jpg"
              alt="Custom 4x4 Qatar desert safari and tailored Doha tour"
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131B3A] via-[#131B3A]/75 to-[#131B3A]/60" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#131B3A]/95 via-[#1D264B]/65 to-transparent rtl:bg-gradient-to-l" />
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <span className="w-2 h-2 rounded-full bg-[#F5BA41]" />
                <span className="t-eyebrow text-white/95 tracking-[0.16em]">
                  {isAr
                    ? "جولات مخصصة في قطر · منذ 2010"
                    : "TAILOR-MADE QATAR JOURNEYS · SINCE 2010"}
                </span>
              </div>

              <h1 className="t-hero-title text-3xl sm:text-4xl lg:text-[48px] font-bold text-white leading-[1.12] tracking-tight">
                {isAr ? (
                  <>
                    صمّم رحلتك الخاصة في{" "}
                    <span className="text-[#F5BA41]">قطر</span> على ذوقك.
                  </>
                ) : (
                  <>
                    Design your <span className="text-[#F5BA41]">custom</span> Qatar tour, your way.
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
                {isAr
                  ? "سواء كنت في ترانزيت سريع بمطار حمد، أو في إجازة عائلية أو رحلة شركات فاخرة — فريقنا في الدوحة يجهز لك جدولاً خاصاً بسيارات دفع رباعي ومرشدين معتمدين."
                  : "Whether you have a 4-hour airport layover, a family getaway, or a VIP desert expedition, our Doha specialists craft a private itinerary around your schedule."}
              </p>
            </div>

            {/* Trust Highlights */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {[
                {
                  icon: Car,
                  text: isAr ? "سيارات دفع رباعي خاصة" : "Private 4x4 Fleet",
                },
                {
                  icon: Plane,
                  text: isAr ? "استقبال من المطار أو الفندق" : "DOH Airport & Hotel Pickup",
                },
                {
                  icon: Clock,
                  text: isAr ? "خطة مخصصة خلال ساعتين" : "Custom Quote Within 2 Hours",
                },
                {
                  icon: ShieldCheck,
                  text: isAr ? "مرشدون مرخصون في الدوحة" : "Licensed Doha Guides",
                },
              ].map((pill) => {
                const Icon = pill.icon;
                return (
                  <div
                    key={pill.text}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white/95"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#F5BA41]" />
                    <span>{pill.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 2: INTERACTIVE CUSTOM TOUR BUILDER + CONCIERGE SIDEBAR
            ============================================================== */}
        <section className="py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-8 lg:gap-10 items-start">
              {/* LEFT: CUSTOM TOUR BUILDER FORM OR CONFIRMATION */}
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10">
                {submittedRef ? (
                  <div className="py-8 text-center space-y-6">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0097CA]">
                        {isAr ? "تم استلام طلبك المخصص" : "CUSTOM REQUEST RECEIVED"}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#1D264B]">
                        {isAr
                          ? `شكراً لك، ${fullName}!`
                          : `Thank you, ${fullName}!`}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                        {isAr
                          ? `رقم مرجع طلبك هو ${submittedRef}. سيتواصل معك مستشار الرحلات في الدوحة قريباً بتفاصيل المسار والسعر المخصص.`
                          : `Your custom trip reference is ${submittedRef}. Our Doha itinerary team will reach out shortly with a tailored route and private quote.`}
                      </p>
                    </div>

                    {/* Recap Summary Box */}
                    <div className="bg-[#F4F8FB] border border-slate-200/80 rounded-2xl p-5 text-start max-w-xl mx-auto space-y-2.5 text-xs">
                      <div className="font-bold text-[#1D264B] text-sm pb-1 border-b border-slate-200/80">
                        {isAr ? "ملخص رحلتك المخصصة" : "Your Custom Trip Summary"}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                        <div>
                          <span className="font-semibold text-[#1D264B]">
                            {isAr ? "الأسلوب:" : "Style:"}
                          </span>{" "}
                          {isAr ? selectedStyleObj.titleAr : selectedStyleObj.title}
                        </div>
                        <div>
                          <span className="font-semibold text-[#1D264B]">
                            {isAr ? "المدة:" : "Duration:"}
                          </span>{" "}
                          {isAr ? selectedDurationObj.labelAr : selectedDurationObj.label}
                        </div>
                        <div>
                          <span className="font-semibold text-[#1D264B]">
                            {isAr ? "التاريخ:" : "Date:"}
                          </span>{" "}
                          {preferredDate || (isAr ? "مرن" : "Flexible")}
                        </div>
                        <div>
                          <span className="font-semibold text-[#1D264B]">
                            {isAr ? "المسافرون:" : "Travelers:"}
                          </span>{" "}
                          {adults} {isAr ? "بالغين" : "Adults"}
                          {childrenCount > 0 && ` · ${childrenCount} ${isAr ? "أطفال" : "Children"}`}
                        </div>
                      </div>
                      {selectedInterestLabels.length > 0 && (
                        <div className="text-slate-600 pt-1">
                          <span className="font-semibold text-[#1D264B]">
                            {isAr ? "الاهتمامات:" : "Interests:"}
                          </span>{" "}
                          {selectedInterestLabels.join(", ")}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold shadow-md transition-all"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>
                          {isAr
                            ? "أرسل الملخص عبر واتساب لرد فوري"
                            : "Send This Plan on WhatsApp"}
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[#1D264B] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                      >
                        {isAr ? "تعديل أو إرسال طلب جديد" : "Plan Another Trip"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Form Header */}
                    <div className="space-y-1.5 border-b border-slate-100 pb-5">
                      <div className="inline-flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#F5BA41]" />
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0097CA]">
                          {isAr ? "مُصمم الرحلات الخاصة" : "CUSTOM TRIP BUILDER"}
                        </span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#1D264B]">
                        {isAr
                          ? "أخبرنا بما تحب أن تستكشفه في قطر"
                          : "Tell us what you want to experience in Qatar"}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {isAr
                          ? "اختر اهتماماتك وتفضيلاتك أدناه وسنجهز لك باقة خاصة بدون التزام مسبق."
                          : "Select your interests and preferences below — zero upfront fee, free itinerary adjustments."}
                      </p>
                    </div>

                    {/* STEP 1: INTERESTS */}
                    <div className="space-y-3">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1D264B]">
                        {isAr ? "1. ما الأماكن والتجارب التي تهمك؟" : "1. What would you like to include?"}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {INTEREST_OPTIONS.map((item) => {
                          const active = selectedInterests.includes(item.id);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => toggleInterest(item.id)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                                active
                                  ? "bg-[#1D264B] text-white border-[#1D264B] shadow-xs"
                                  : "bg-[#FAFBFC] hover:bg-[#EAF6FD] text-[#1D264B] border-slate-200"
                              }`}
                            >
                              {active && <Check className="w-3.5 h-3.5 text-[#F5BA41]" />}
                              <span>{isAr ? item.labelAr : item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* STEP 2: TRIP STYLE */}
                    <div className="space-y-3">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1D264B]">
                        {isAr ? "2. اختر أسلوب رحلتك" : "2. Choose your trip style"}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {TRIP_STYLES.map((style) => {
                          const active = tripStyle === style.id;
                          return (
                            <button
                              key={style.id}
                              type="button"
                              onClick={() => setTripStyle(style.id)}
                              className={`p-3.5 rounded-2xl border text-start transition-all cursor-pointer ${
                                active
                                  ? "bg-[#EAF6FD] border-[#38A9E6] ring-1 ring-[#38A9E6]"
                                  : "bg-[#FAFBFC] hover:bg-white border-slate-200"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-[#1D264B]">
                                  {isAr ? style.titleAr : style.title}
                                </span>
                                <span
                                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                    active
                                      ? "bg-[#0097CA] border-[#0097CA] text-white"
                                      : "border-slate-300"
                                  }`}
                                >
                                  {active && <Check className="w-2.5 h-2.5" />}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 mt-1">
                                {isAr ? style.descAr : style.desc}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* STEP 3: DATE, DURATION & TRAVELERS */}
                    <div className="space-y-4">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1D264B]">
                        {isAr ? "3. التوقيت وعدد المسافرين" : "3. Dates, duration & group size"}
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#0097CA]" />
                            {isAr ? "التاريخ المفضل (اختياري)" : "Preferred Date (Optional)"}
                          </span>
                          <input
                            type="date"
                            value={preferredDate}
                            onChange={(e) => setPreferredDate(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#FAFBFC] focus:bg-white text-xs font-medium text-[#1D264B] focus:outline-hidden focus:border-[#38A9E6]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#0097CA]" />
                            {isAr ? "مدة الجولة" : "Tour Duration"}
                          </span>
                          <select
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#FAFBFC] focus:bg-white text-xs font-medium text-[#1D264B] focus:outline-hidden focus:border-[#38A9E6] cursor-pointer"
                          >
                            {DURATION_OPTIONS.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {isAr ? opt.labelAr : opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Travelers Counter */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-slate-200 bg-[#FAFBFC]">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-[#0097CA]" />
                            <div>
                              <span className="block text-xs font-bold text-[#1D264B]">
                                {isAr ? "البالغون" : "Adults"}
                              </span>
                              <span className="block text-[10px] text-slate-400">
                                {isAr ? "12+ سنة" : "Age 12+"}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setAdults((v) => Math.max(1, v - 1))}
                              aria-label="Decrease adults"
                              className="w-7 h-7 rounded-full border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{adults}</span>
                            <button
                              type="button"
                              onClick={() => setAdults((v) => Math.min(50, v + 1))}
                              aria-label="Increase adults"
                              className="w-7 h-7 rounded-full border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-slate-200 bg-[#FAFBFC]">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-[#F5BA41]" />
                            <div>
                              <span className="block text-xs font-bold text-[#1D264B]">
                                {isAr ? "الأطفال" : "Children"}
                              </span>
                              <span className="block text-[10px] text-slate-400">
                                {isAr ? "2–11 سنة" : "Age 2–11"}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setChildrenCount((v) => Math.max(0, v - 1))}
                              aria-label="Decrease children"
                              className="w-7 h-7 rounded-full border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{childrenCount}</span>
                            <button
                              type="button"
                              onClick={() => setChildrenCount((v) => Math.min(30, v + 1))}
                              aria-label="Increase children"
                              className="w-7 h-7 rounded-full border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Pickup Location & Vehicle */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#0097CA]" />
                            {isAr ? "نقطة الاستقبال" : "Pickup Location"}
                          </span>
                          <select
                            value={pickupType}
                            onChange={(e) => setPickupType(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#FAFBFC] focus:bg-white text-xs font-medium text-[#1D264B] focus:outline-hidden focus:border-[#38A9E6] cursor-pointer"
                          >
                            {PICKUP_OPTIONS.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {isAr ? opt.labelAr : opt.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                            <Car className="w-3.5 h-3.5 text-[#0097CA]" />
                            {isAr ? "تفضيل المركبة" : "Vehicle Preference"}
                          </span>
                          <select
                            value={vehicleTier}
                            onChange={(e) => setVehicleTier(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#FAFBFC] focus:bg-white text-xs font-medium text-[#1D264B] focus:outline-hidden focus:border-[#38A9E6] cursor-pointer"
                          >
                            <option value="Private 4x4 Land Cruiser">
                              {isAr ? "تويوتا لاندكروزر 4x4 خاصة" : "Private 4x4 Land Cruiser"}
                            </option>
                            <option value="VIP Luxury SUV">
                              {isAr ? "سيارة VIP فاخرة" : "VIP Luxury SUV"}
                            </option>
                            <option value="Family / Group Van">
                              {isAr ? "فان عائلي أو حافلة للمجموعات" : "Family / Group Van or Coach"}
                            </option>
                          </select>
                        </div>
                      </div>

                      <input
                        type="text"
                        value={pickupDetails}
                        onChange={(e) => setPickupDetails(e.target.value)}
                        placeholder={
                          isAr
                            ? "اسم الفندق في الدوحة أو رقم رحلة الطيران (اختياري)..."
                            : "Hotel name in Doha or flight number (optional)..."
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#FAFBFC] focus:bg-white text-xs text-[#1D264B] placeholder-slate-400 focus:outline-hidden focus:border-[#38A9E6]"
                      />
                    </div>

                    {/* STEP 4: GUEST DETAILS */}
                    <div className="space-y-4 pt-2 border-t border-slate-100">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1D264B]">
                        {isAr ? "4. بيانات التواصل" : "4. Your contact details"}
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <span className="text-xs font-semibold text-slate-700 block">
                            {isAr ? "الاسم الكامل *" : "Full Name *"}
                          </span>
                          <input
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder={isAr ? "الاسم الكامل" : "e.g. Tariq Al-Mansoor"}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#FAFBFC] focus:bg-white text-xs text-[#1D264B] placeholder-slate-400 focus:outline-hidden focus:border-[#38A9E6]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-xs font-semibold text-slate-700 block">
                            {isAr ? "البريد الإلكتروني *" : "Email Address *"}
                          </span>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#FAFBFC] focus:bg-white text-xs text-[#1D264B] placeholder-slate-400 focus:outline-hidden focus:border-[#38A9E6]"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-xs font-semibold text-slate-700 block">
                          {isAr ? "رقم الهاتف / واتساب *" : "Phone / WhatsApp Number *"}
                        </span>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+974 50 123 4567"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#FAFBFC] focus:bg-white text-xs text-[#1D264B] placeholder-slate-400 focus:outline-hidden focus:border-[#38A9E6]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-xs font-semibold text-slate-700 block">
                          {isAr ? "ملاحظات أو طلبات خاصة (اختياري)" : "Special Requests or Notes (Optional)"}
                        </span>
                        <textarea
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={
                            isAr
                              ? "مثال: غداء حلال، مقعد أطفال، لغة المرشد المطلوبة، أو أوقات الترانزيت..."
                              : "e.g. Sunset timing, child car seat, preferred guide language, or dietary notes..."
                          }
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#FAFBFC] focus:bg-white text-xs text-[#1D264B] placeholder-slate-400 focus:outline-hidden focus:border-[#38A9E6] resize-y"
                        />
                      </div>
                    </div>

                    {/* SUBMIT ACTIONS */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                      <button
                        type="submit"
                        className="flex-1 py-3.5 px-6 rounded-full bg-[#1D264B] hover:bg-[#131B3A] text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                      >
                        <span>
                          {isAr ? "اطلب خطة رحلتك المخصصة" : "Request Custom Itinerary"}
                        </span>
                        <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                      </button>

                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-3.5 px-5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold shadow-sm transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{isAr ? "تواصل عبر واتساب" : "Send via WhatsApp"}</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>

              {/* RIGHT: DOHA CONCIERGE & HOW IT WORKS */}
              <aside className="space-y-6 lg:sticky lg:top-28">
                {/* How It Works Card */}
                <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-5">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-[#0097CA]" />
                    <h3 className="text-base font-bold text-[#1D264B]">
                      {isAr ? "كيف نصمم رحلتك؟" : "How custom planning works"}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        step: "01",
                        title: isAr ? "شاركنا تفضيلاتك" : "Share your wishlist",
                        desc: isAr
                          ? "اختر الأماكن، التوقيت، وعدد المسافرين خلال دقيقة واحدة."
                          : "Pick your interests, dates, and group size in under a minute.",
                      },
                      {
                        step: "02",
                        title: isAr ? "خطة خاصة خلال ساعتين" : "Tailored plan within 2 hours",
                        desc: isAr
                          ? "يجهز فريقنا في الدوحة مساراً مخصصاً وعرض سعر شفاف."
                          : "Our Doha team sends a custom route and transparent private quote.",
                      },
                      {
                        step: "03",
                        title: isAr ? "تأكيد واستقبال مريح" : "Confirm & seamless pickup",
                        desc: isAr
                          ? "استقبل سائقك المعتمد في الفندق أو المطار واستمتع بقطر."
                          : "Meet your licensed guide at your hotel or DOH airport and explore.",
                      },
                    ].map((item) => (
                      <div key={item.step} className="flex items-start gap-3">
                        <span className="w-7 h-7 rounded-xl bg-[#EAF6FD] text-[#0097CA] text-xs font-extrabold flex items-center justify-center shrink-0">
                          {item.step}
                        </span>
                        <div>
                          <div className="text-xs font-bold text-[#1D264B]">{item.title}</div>
                          <p className="text-[11.5px] text-slate-500 mt-0.5 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Doha Concierge Navy Card */}
                <div className="bg-[#131B3A] text-white rounded-3xl p-6 shadow-lg space-y-5 relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#FAD375]">
                      {isAr ? "فريق الدوحة المباشر" : "DOHA CONCIERGE DESK"}
                    </span>
                    <div className="inline-flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full text-[11px] font-bold">
                      <Star className="w-3 h-3 fill-[#F5BA41] text-[#F5BA41]" />
                      <span>{siteConfig.rating}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {isAr
                        ? "تحتاج رداً فورياً؟ تحدث معنا مباشرة."
                        : "Prefer to plan live with our Doha team?"}
                    </h3>
                    <p className="text-xs text-white/75 mt-1.5 leading-relaxed">
                      {isAr
                        ? "متاحون يومياً للرد على استفساراتكم باللغتين العربية والإنجليزية."
                        : "Real local trip planners in Doha — available daily for instant WhatsApp, phone, and email support."}
                    </p>
                  </div>

                  <div className="space-y-2.5 text-xs pt-1 border-t border-white/15">
                    <a
                      href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                      className="flex items-center gap-2.5 text-white/90 hover:text-[#38A9E6] transition-colors pt-2"
                    >
                      <Phone className="w-4 h-4 text-[#F5BA41] shrink-0" />
                      <span className="font-semibold">{siteConfig.phone}</span>
                    </a>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="flex items-center gap-2.5 text-white/90 hover:text-[#38A9E6] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#38A9E6] shrink-0" />
                      <span className="font-semibold">{siteConfig.email}</span>
                    </a>
                    <div className="flex items-center gap-2.5 text-white/80">
                      <MapPin className="w-4 h-4 text-[#F5BA41] shrink-0" />
                      <span>{isAr ? "النجمة، الدوحة، قطر" : "Najma, Doha, State of Qatar"}</span>
                    </div>
                  </div>

                  <div className="pt-1 flex items-center justify-between gap-3">
                    <Link
                      href="/experiences"
                      className="text-xs font-bold text-[#38A9E6] hover:text-[#F5BA41] transition-colors inline-flex items-center gap-1"
                    >
                      <span>{isAr ? "تصفح الباقات الجاهزة" : "Browse ready packages"}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
