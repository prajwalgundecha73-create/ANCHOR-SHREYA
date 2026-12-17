import React from "react";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E8BE5A]/45 bg-gradient-to-b from-[#FFF4D8] to-[#FFE7CC] text-[#231B15]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#231B15]">
              {SITE_CONFIG.wordmark}
            </p>
            <p className="mt-1 text-xs font-bold tracking-[0.22em] text-[#C86425] uppercase">
              {SITE_CONFIG.brandHandle} &bull; {SITE_CONFIG.role}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C4B3B]">
              &ldquo;{SITE_CONFIG.taglinePrimary}&rdquo; Bringing certified artistry and M.Com
              executive poise to Weddings, Corporate Functions, Baby Showers, Birthdays, and
              Anniversaries.
            </p>
            <p className="mt-4 break-words font-serif text-base italic text-[#B5541A]">
              {SITE_CONFIG.hashtag}
            </p>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold tracking-[0.2em] text-[#B57A14] uppercase">
              Direct Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex min-h-[36px] items-center gap-2.5 font-medium text-[#231B15] transition hover:text-[#C86425]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#DF7E38]" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="inline-flex min-h-[36px] items-center gap-2.5 font-medium text-[#231B15] transition hover:text-[#C86425]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#DF7E38]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[#5C4B3B]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DF7E38]" aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </li>
            </ul>
          </div>

          {/* Social & Quick Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-[0.2em] text-[#B57A14] uppercase">
              Follow &amp; Connect
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={SITE_CONFIG.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-[#E8BE5A]/60 bg-white/85 px-4 py-2 text-sm font-semibold text-[#231B15] transition hover:border-[#DF7E38] hover:bg-white hover:text-[#C86425]"
              >
                <Instagram className="h-4 w-4 text-[#DF7E38]" aria-hidden="true" />
                <span>{SITE_CONFIG.instagramHandle} (5.5K+)</span>
              </a>

              <a
                href={SITE_CONFIG.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-[#E8BE5A]/60 bg-white/85 px-4 py-2 text-sm font-semibold text-[#231B15] transition hover:border-[#D49D2E] hover:bg-white hover:text-[#B57A14]"
              >
                <Share2 className="h-4 w-4 text-[#D49D2E]" aria-hidden="true" />
                <span>Facebook: {SITE_CONFIG.facebookHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#D99B26]/25 pt-6 text-xs text-[#5C4B3B] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SITE_CONFIG.name} ({SITE_CONFIG.brandHandle}). All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#book" className="font-medium transition hover:text-[#C86425]">
              Book an Event
            </a>
            <Link
              href="/admin"
              className="text-[#5C4B3B]/80 transition hover:text-[#C86425]"
            >
              Owner Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
