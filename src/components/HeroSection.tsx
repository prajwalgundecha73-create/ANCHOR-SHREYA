"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Award, GraduationCap, Instagram, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const TRUST_ITEMS = [
  {
    icon: Award,
    label: "Certified Anchor",
    iconBg: "bg-[#FFF3CC] text-[#B87D14] border-[#F2C96B]/60",
  },
  {
    icon: GraduationCap,
    label: "M.Com Background",
    iconBg: "bg-[#FFEAD6] text-[#C86425] border-[#F3B07A]/60",
  },
  {
    icon: Instagram,
    label: "5,500+ Instagram Community",
    iconBg: "bg-[#FFE8E4] text-[#C25442] border-[#F2AEA3]/60",
  },
  {
    icon: MapPin,
    label: "Pune & Beyond",
    iconBg: "bg-[#EAF6EE] text-[#2F7556] border-[#96CEB0]/60",
  },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="hero-ambient-glow relative overflow-hidden border-b border-[#E8BE5A]/30 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-[#F2C96B]/70 bg-[#FFF5D4] px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#A45D18] uppercase shadow-xs sm:text-xs">
              <span>{SITE_CONFIG.role}</span>
              <span className="text-[#DF7E38]" aria-hidden="true">&bull;</span>
              <span>{SITE_CONFIG.shortLocation}</span>
            </p>

            <h1
              className="mt-6 font-serif font-medium tracking-[-0.015em] text-[#231B15]"
              style={{ fontSize: "clamp(2.65rem, 5.4vw, 4.75rem)", lineHeight: 1.04 }}
            >
              Let&rsquo;s Make It{" "}
              <span className="bg-gradient-to-r from-[#D46B27] via-[#DF7E38] to-[#D49D2E] bg-clip-text italic text-transparent">
                Unforgettable
              </span>
            </h1>

            <p className="mt-4 font-serif text-xl italic text-[#B56E18] sm:text-2xl">
              &ldquo;{SITE_CONFIG.taglinePrimary}&rdquo;
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#66584D] sm:text-lg">
              Meet <strong className="font-semibold text-[#231B15]">{SITE_CONFIG.name}</strong>{" "}
              (<span className="font-semibold text-[#C86425]">{SITE_CONFIG.brandHandle}</span>)—bringing
              certified stage mastery and the structured poise of an{" "}
              <strong className="font-semibold text-[#231B15]">M.Com background</strong> to Pune&rsquo;s
              most cherished Weddings, Corporate Galas, Baby Showers, Birthdays, and Anniversaries.
            </p>

            {/* Dual Action CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#book"
                className="btn-sunlit-gold inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all"
              >
                <span>Book Your Event</span>
                <ArrowRight className="h-4 w-4 text-[#FFF4C2]" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#E8BE5A]/80 bg-[#FFFDF7] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#231B15] transition-all hover:border-[#DF7E38] hover:bg-[#FFF3D6] hover:text-[#B5541A]"
              >
                <span>Explore Services</span>
              </a>

              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-[#66584D] transition hover:text-[#C86425]"
              >
                <Phone className="h-4 w-4 text-[#DF7E38]" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Refined Portrait Showcase Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            {/* Sunlit Light-Yellow & Apricot Architectural Offset Frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 translate-x-2 translate-y-2 rounded-[2rem] border border-[#E8BE5A]/55 bg-gradient-to-br from-[#FFF3CC]/80 via-[#FFE5CC]/65 to-[#FFF7DF]/80 sm:translate-x-3 sm:translate-y-3"
            />

            <div className="luxury-card relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#FFFDF7] to-[#FFF4DD] p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[#FFF5DC]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SITE_CONFIG.heroPortrait}
                  alt={SITE_CONFIG.heroPortraitAlt}
                  fetchPriority="high"
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Floating Editorial Credential Strip */}
              <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-[#E8BE5A]/50 bg-white/95 px-4 py-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#C86425] uppercase">
                    Instagram Community
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#231B15]">
                    {SITE_CONFIG.instagramHandle} &bull; {SITE_CONFIG.instagramFollowers}
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Anchor Shreyaa on Instagram"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#F3B07A]/60 bg-[#FFEAD6] text-[#C86425] transition hover:bg-[#DF7E38] hover:text-white"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sunlit Luxury Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-12 rounded-2xl border border-[#E8BE5A]/45 bg-white/92 px-5 py-4 shadow-[0_14px_32px_-20px_rgba(212,132,46,0.28)] sm:mt-14 sm:px-8"
        >
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {TRUST_ITEMS.map(({ icon: Icon, label, iconBg }) => (
              <li
                key={label}
                className="flex items-center gap-3 text-sm font-semibold text-[#231B15]"
              >
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${iconBg}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
