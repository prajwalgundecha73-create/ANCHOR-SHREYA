"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Compass, HeartHandshake, Mic2 } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const PILLARS = [
  {
    icon: Award,
    title: "Certified Stage Mastery",
    description:
      "Formally certified anchoring craft with crisp diction, effortless bilingual transitions, and calm command over timelines.",
    cardAccent: "border-t-[3px] border-t-[#E2B74B] bg-gradient-to-b from-[#FFFDF4] to-[#FFF7DE]",
    iconStyle: "border-[#F2C96B]/60 bg-[#FFF3CC] text-[#B57A14]",
  },
  {
    icon: Compass,
    title: "M.Com Executive Poise",
    description:
      "Grounded in an M.Com background—bringing structured event planning, articulate leadership presence, and corporate credibility.",
    cardAccent: "border-t-[3px] border-t-[#DF7E38] bg-gradient-to-b from-[#FFFCF9] to-[#FFEFE0]",
    iconStyle: "border-[#F3B07A]/60 bg-[#FFEAD6] text-[#C86425]",
  },
  {
    icon: HeartHandshake,
    title: "Warm Family Connection",
    description:
      "Equally at home uniting three generations at a wedding Sangeet or creating joyful, heartfelt energy at intimate family celebrations.",
    cardAccent: "border-t-[3px] border-t-[#4A916E] bg-gradient-to-b from-[#FAFDFA] to-[#EAF6EE]",
    iconStyle: "border-[#96CEB0]/60 bg-[#E3F3E9] text-[#2F7556]",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#E8BE5A]/30 bg-[#FFFFFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-bold tracking-[0.24em] text-[#C86425] uppercase sm:text-xs">
              About Shreya Khabiya
            </p>
            <h2
              className="mt-3 font-serif font-medium tracking-tight text-[#231B15]"
              style={{ fontSize: "clamp(2rem, 3.6vw, 3.1rem)", lineHeight: 1.12 }}
            >
              Where Executive Poise Meets{" "}
              <span className="italic text-[#DF7E38]">Heartfelt Storytelling</span>
            </h2>

            <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-[#F2C96B]/60 bg-gradient-to-r from-[#FFF5D6] to-[#FFEAD6] px-5 py-3.5 shadow-xs">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#DF7E38] to-[#D49D2E] text-white">
                <Mic2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="text-sm">
                <p className="font-semibold text-[#231B15]">{SITE_CONFIG.brandHandle}</p>
                <p className="text-xs font-semibold text-[#B5541A]">{SITE_CONFIG.location}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-5 text-base leading-relaxed text-[#66584D] sm:text-lg lg:col-span-7"
          >
            <p>
              A truly memorable event is defined by how effortlessly every guest feels welcomed,
              engaged, and carried through each milestone. As a{" "}
              <strong className="font-semibold text-[#231B15]">
                Certified Professional Anchor
              </strong>{" "}
              based in Pune (Pimpri-Chinchwad),{" "}
              <strong className="font-semibold text-[#C86425]">Shreya Khabiya</strong> bridges
              elegance with genuine human warmth.
            </p>
            <p>
              Backed by an <strong className="font-semibold text-[#231B15]">M.Com background</strong>,
              Shreya brings structured preparation, articulate fluency, and confident stage composure
              to high-stakes corporate conferences, award nights, and brand launches—while infusing
              weddings, baby showers, birthdays, and anniversaries with bespoke family rapport and
              celebratory charm.
            </p>
            <div className="rounded-2xl border border-[#F2C96B]/55 bg-gradient-to-r from-[#FFF7DF] via-[#FFEFDC] to-[#FFF7DF] px-5 py-3.5">
              <p className="break-words font-serif text-xl italic text-[#B5541A]">
                {SITE_CONFIG.hashtag}
              </p>
            </div>
          </motion.div>
        </div>

        {/* 3-Pillar Grid with Sunlit Pastel Luxury Accents */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, description, cardAccent, iconStyle }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className={`rounded-2xl border border-[#E8BE5A]/35 p-6 shadow-[0_14px_34px_-22px_rgba(212,132,46,0.22)] sm:p-7 ${cardAccent}`}
            >
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${iconStyle}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-serif text-2xl font-medium text-[#231B15]">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#66584D] sm:text-base">
                {description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
