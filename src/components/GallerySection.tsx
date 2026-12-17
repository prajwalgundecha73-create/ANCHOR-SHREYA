"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Instagram, Share2 } from "lucide-react";
import { GALLERY_ITEMS, SITE_CONFIG } from "@/data/site";

export function GallerySection() {
  return (
    <section
      id="gallery"
      className="border-b border-[#E8BE5A]/30 bg-[#FFFFFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.24em] text-[#B57A14] uppercase sm:text-xs">
              Curated Moments &bull; Social Showcase
            </p>
            <h2
              className="mt-3 font-serif font-medium tracking-tight text-[#231B15]"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.2rem)", lineHeight: 1.12 }}
            >
              Stage Highlights &amp;{" "}
              <span className="italic text-[#DF7E38]">Celebrations</span>
            </h2>
            <p className="mt-3 break-words font-serif text-lg italic text-[#C86425] sm:text-xl">
              {SITE_CONFIG.hashtag}
            </p>
          </div>

          {/* Direct Follow Buttons */}
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sunlit-gold inline-flex min-h-[44px] items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold transition"
            >
              <Instagram className="h-4 w-4 text-[#FFF4C2]" aria-hidden="true" />
              <span>Follow {SITE_CONFIG.instagramHandle}</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] text-[#FFF9DF]">
                5.5K+
              </span>
            </a>

            <a
              href={SITE_CONFIG.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F2C96B]/70 bg-[#FFF5D4] px-5 py-2.5 text-sm font-semibold text-[#8A5610] transition hover:bg-[#FFEAD6] hover:text-[#B5541A]"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>Facebook: {SITE_CONFIG.facebookHandle}</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Responsive Editorial Masonry Grid */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {GALLERY_ITEMS.map((item, index) => {
            const aspectClass =
              item.aspect === "portrait"
                ? "aspect-[4/5]"
                : item.aspect === "landscape"
                  ? "aspect-[4/3]"
                  : "aspect-square";

            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="luxury-card group break-inside-avoid overflow-hidden rounded-2xl bg-[#FFFDF7] p-2.5 transition-all hover:border-[#DF7E38]/55"
              >
                <div
                  className={`relative w-full overflow-hidden rounded-xl bg-[#FFF5DC] ${aspectClass}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-2 pt-3 pb-1.5">
                  <div>
                    <p className="font-serif text-xl font-medium text-[#231B15]">
                      {item.title}
                    </p>
                    <p className="text-xs font-semibold text-[#C86425]">
                      {item.category} <span className="text-[#D49D2E]">&bull;</span>{" "}
                      <span className="font-medium text-[#66584D]">{item.location}</span>
                    </p>
                  </div>
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-[#DF7E38] to-[#F2C96B]"
                    aria-hidden="true"
                  />
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
