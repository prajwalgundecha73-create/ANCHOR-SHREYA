"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Baby,
  BriefcaseBusiness,
  Cake,
  Gem,
  HeartHandshake,
  Sparkles,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/site";
import type { EventType } from "@/lib/validation";

const ICON_MAP = {
  HeartHandshake,
  BriefcaseBusiness,
  Baby,
  Cake,
  Gem,
  Sparkles,
} as const;

interface AccentStyle {
  topBorder: string;
  iconBox: string;
  subtitle: string;
  dot: string;
  numberBadge: string;
  ctaHover: string;
}

const SERVICE_ACCENTS: Record<string, AccentStyle> = {
  weddings: {
    topBorder: "border-t-[3px] border-t-[#DF7E38]",
    iconBox: "border-[#F3B07A]/60 bg-[#FFEAD6] text-[#C86425] group-hover:bg-[#DF7E38] group-hover:text-white",
    subtitle: "text-[#C86425]",
    dot: "bg-[#DF7E38]",
    numberBadge: "bg-[#FFEAD6] text-[#C86425]",
    ctaHover: "hover:border-[#DF7E38] hover:bg-[#DF7E38] hover:text-white",
  },
  corporate: {
    topBorder: "border-t-[3px] border-t-[#D49D2E]",
    iconBox: "border-[#F2C96B]/60 bg-[#FFF4D1] text-[#B57A14] group-hover:bg-[#D49D2E] group-hover:text-white",
    subtitle: "text-[#B57A14]",
    dot: "bg-[#D49D2E]",
    numberBadge: "bg-[#FFF4D1] text-[#B57A14]",
    ctaHover: "hover:border-[#D49D2E] hover:bg-[#D49D2E] hover:text-white",
  },
  "baby-showers": {
    topBorder: "border-t-[3px] border-t-[#4A916E]",
    iconBox: "border-[#96CEB0]/60 bg-[#EAF6EE] text-[#2F7556] group-hover:bg-[#3F8262] group-hover:text-white",
    subtitle: "text-[#2F7556]",
    dot: "bg-[#4A916E]",
    numberBadge: "bg-[#EAF6EE] text-[#2F7556]",
    ctaHover: "hover:border-[#3F8262] hover:bg-[#3F8262] hover:text-white",
  },
  birthdays: {
    topBorder: "border-t-[3px] border-t-[#E89830]",
    iconBox: "border-[#F6C87E]/60 bg-[#FFF0D4] text-[#C26E14] group-hover:bg-[#E89830] group-hover:text-white",
    subtitle: "text-[#C26E14]",
    dot: "bg-[#E89830]",
    numberBadge: "bg-[#FFF0D4] text-[#C26E14]",
    ctaHover: "hover:border-[#E89830] hover:bg-[#E89830] hover:text-white",
  },
  anniversaries: {
    topBorder: "border-t-[3px] border-t-[#D66853]",
    iconBox: "border-[#F2AEA3]/60 bg-[#FFE9E4] text-[#C25442] group-hover:bg-[#D66853] group-hover:text-white",
    subtitle: "text-[#C25442]",
    dot: "bg-[#D66853]",
    numberBadge: "bg-[#FFE9E4] text-[#C25442]",
    ctaHover: "hover:border-[#D66853] hover:bg-[#D66853] hover:text-white",
  },
  "custom-events": {
    topBorder: "border-t-[3px] border-t-[#3E7B8C]",
    iconBox: "border-[#9EC9D4]/60 bg-[#EBF5F8] text-[#2F6473] group-hover:bg-[#3E7B8C] group-hover:text-white",
    subtitle: "text-[#2F6473]",
    dot: "bg-[#3E7B8C]",
    numberBadge: "bg-[#EBF5F8] text-[#2F6473]",
    ctaHover: "hover:border-[#3E7B8C] hover:bg-[#3E7B8C] hover:text-white",
  },
};

interface ServicesSectionProps {
  onSelectEventType: (eventType: EventType) => void;
}

export function ServicesSection({ onSelectEventType }: ServicesSectionProps) {
  const handleInquire = (service: ServiceItem) => {
    onSelectEventType(service.bookingValue);
    const bookSection = document.getElementById("book");
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="border-b border-[#E8BE5A]/30 bg-gradient-to-b from-[#FFFBF4] via-[#FFF6E3]/70 to-[#FFFBF4] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex rounded-full border border-[#F2C96B]/60 bg-[#FFF4D1] px-4 py-1 text-[11px] font-bold tracking-[0.22em] text-[#B57A14] uppercase sm:text-xs">
            Signature Specializations
          </p>
          <h2
            className="mt-4 font-serif font-medium tracking-tight text-[#231B15]"
            style={{ fontSize: "clamp(2rem, 3.8vw, 3.2rem)", lineHeight: 1.12 }}
          >
            Curated Hosting for Every{" "}
            <span className="italic text-[#DF7E38]">Milestone</span>
          </h2>
          <p className="mt-4 text-base text-[#66584D] sm:text-lg">
            Each occasion is thoughtfully scripted and paced to match your guests, venue, and
            celebration style.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            const accent = SERVICE_ACCENTS[service.id] ?? SERVICE_ACCENTS.weddings;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`luxury-card group flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-22px_rgba(223,126,56,0.28)] sm:p-7 ${accent.topBorder}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-300 ${accent.iconBox}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold tracking-[0.18em] ${accent.numberBadge}`}
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-medium text-[#231B15]">
                    {service.title}
                  </h3>
                  <p className={`mt-1 text-xs font-bold tracking-[0.14em] uppercase ${accent.subtitle}`}>
                    {service.subtitle}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#66584D]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#E8BE5A]/25 pt-4">
                    {service.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2 text-xs font-semibold text-[#231B15]"
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleInquire(service)}
                    className={`inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#E8BE5A]/55 bg-[#FFFBF4] px-4 py-2.5 text-sm font-semibold text-[#231B15] transition-all ${accent.ctaHover}`}
                  >
                    <span>Inquire for this Event</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
