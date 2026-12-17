"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-b border-[#E8BE5A]/30 bg-gradient-to-b from-[#FFF6DC]/80 via-[#FFEEDF]/70 to-[#FFFBF4] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex rounded-full border border-[#F3B07A]/60 bg-[#FFEAD6] px-4 py-1 text-[11px] font-bold tracking-[0.22em] text-[#C86425] uppercase sm:text-xs">
            Client Reflections
          </p>
          <h2
            className="mt-4 font-serif font-medium tracking-tight text-[#231B15]"
            style={{ fontSize: "clamp(2rem, 3.8vw, 3.2rem)", lineHeight: 1.12 }}
          >
            Words from Cherished{" "}
            <span className="italic text-[#DF7E38]">Celebrations</span>
          </h2>
          <p className="mt-3 text-sm text-[#66584D] sm:text-base">
            Sample client stories representing wedding families, corporate leadership teams, and
            milestone hosts across Pune.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((item, index) => {
            const isOrangeAccent = index % 2 === 0;
            return (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`luxury-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 ${
                  isOrangeAccent
                    ? "border-l-[4px] border-l-[#DF7E38]"
                    : "border-l-[4px] border-l-[#E2B74B]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border ${
                        isOrangeAccent
                          ? "border-[#F3B07A]/60 bg-[#FFEAD6] text-[#C86425]"
                          : "border-[#F2C96B]/60 bg-[#FFF4D1] text-[#B57A14]"
                      }`}
                    >
                      <Quote className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-[#F2B94B] text-[#E29D22]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-5 font-serif text-xl leading-relaxed text-[#231B15] sm:text-2xl">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 border-t border-[#E8BE5A]/25 pt-4">
                  <p className="text-sm font-semibold text-[#231B15]">{item.author}</p>
                  <p className="mt-0.5 text-xs font-bold tracking-wide text-[#C86425] uppercase">
                    {item.eventTitle} &bull; {item.location}
                  </p>
                </footer>
              </motion.blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}
