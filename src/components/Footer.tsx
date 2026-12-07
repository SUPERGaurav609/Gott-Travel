"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

function InstagramIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function FacebookIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

function YoutubeIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z"/>
    </svg>
  );
}

function LinkedinIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z"/>
    </svg>
  );
}

export function Footer() {
  const { language } = useLanguage();

  return (
    <footer className="bg-[#131B3A] text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_1fr] gap-10 lg:gap-14">
          {/* Left Column: Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block group">
              <div className="relative h-12 sm:h-14 md:h-16 w-48 sm:w-56 md:w-64">
                <Image
                  src="/brand/logo-blue.png"
                  alt="GottQatar"
                  fill
                  className="object-contain object-left rtl:object-right brightness-0 invert transition-transform duration-300 scale-[1.15] sm:scale-[1.2] md:scale-[1.25] origin-left rtl:origin-right group-hover:scale-[1.3]"
                />
              </div>
            </Link>

            <h3 className="text-[19px] sm:text-[22px] font-bold text-white tracking-tight leading-snug">
              {language === "ar"
                ? "جاهز للتخطيط لرحلتك القادمة؟"
                : "Ready to plan your next trip?"}
            </h3>

            <p className="text-xs sm:text-[13px] text-white/70 max-w-md leading-relaxed">
              {language === "ar"
                ? "سفاري خور العديد، جولات الدوحة ولوسيل، وتجارب قطر الأصيلة بإشراف فريقنا المحلي منذ عام 2010."
                : "Curated Khor Al Adaid desert safaris, Doha & Lusail tours, and authentic Arabian hospitality operated by our Doha team since 2010."}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-white/80">
              <a href="mailto:info@gottqatar.com" className="hover:text-cyan-300 transition-colors">
                info@gottqatar.com
              </a>
              <span className="text-white/30">•</span>
              <a href="mailto:gottqatar@gmail.com" className="hover:text-cyan-300 transition-colors">
                gottqatar@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://www.instagram.com/gott_qatar"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors text-white/70"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors text-white/70"
              >
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.tiktok.com/@gott_qatar"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors text-white/70 font-bold text-[10px]"
              >
                TT
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors text-white/70"
              >
                <YoutubeIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors text-white/70"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column 1: Explore */}
          <div className="space-y-3.5">
            <h4 className="text-[11px] font-bold text-white/50 uppercase tracking-[0.16em]">
              {language === "ar" ? "استكشف" : "EXPLORE"}
            </h4>
            <ul className="space-y-2.5 text-[13px] text-white/80">
              <li>
                <Link href="/" className="hover:text-cyan-300 transition-colors">
                  {language === "ar" ? "الرئيسية" : "Home"}
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="hover:text-cyan-300 transition-colors">
                  {language === "ar" ? "تجارب سياحية" : "Experiences"}
                </Link>
              </li>
              <li>
                <Link href="/multiday" className="hover:text-cyan-300 transition-colors">
                  {language === "ar" ? "رحلات متعددة الأيام" : "Multi-day tours"}
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-cyan-300 transition-colors">
                  {language === "ar" ? "تقييمات الضيوف" : "Reviews"}
                </Link>
              </li>
              <li>
                <Link href="/#destinations" className="hover:text-cyan-300 transition-colors">
                  {language === "ar" ? "المدونة السياحية" : "Blog"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Right Column 2: Support & Policies */}
          <div className="space-y-3.5">
            <h4 className="text-[11px] font-bold text-white/50 uppercase tracking-[0.16em]">
              {language === "ar" ? "الدعم والمساعدة" : "SUPPORT"}
            </h4>
            <ul className="space-y-2 text-[13px] text-white/80">
              <li>
                <Link href="/about" className="hover:text-cyan-300 transition-colors">
                  {language === "ar" ? "من نحن" : "About us"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-300 transition-colors">
                  {language === "ar" ? "اتصل بنا" : "Contact"}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-cyan-300 transition-colors">
                  {language === "ar" ? "الأسئلة الشائعة" : "FAQ"}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-cyan-300 transition-colors">
                  {language === "ar" ? "الشروط والأحكام" : "Terms"}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-cyan-300 transition-colors">
                  {language === "ar" ? "سياسة الخصوصية" : "Privacy"}
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-cyan-300 transition-colors">
                  {language === "ar" ? "سياسة ملفات تعريف الارتباط" : "Cookie policy"}
                </Link>
              </li>
              <li>
                <Link href="/cookies#your-choices" className="hover:text-cyan-300 transition-colors">
                  {language === "ar" ? "إعدادات الكوكيز" : "Cookie settings"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Credit */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div>
            © 2010-2026 GottQatar LLC. {language === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </div>

          <div className="text-center text-white/75">
            Crafted With <span aria-hidden="true">❤️</span> by{" "}
            <a
              href="https://www.worknestconnect.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#38A9E6] hover:text-[#F5BA41] transition-colors underline-offset-4 hover:underline"
            >
              Worknest Connect
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
