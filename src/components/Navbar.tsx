"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const NAV_LINKS = [
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "testimonials", label: "Testimonials", href: "#testimonials" },
  { id: "book", label: "Book Now", href: "#book" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setDrawerOpen(false);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeDrawer();
    }
  };

  const handleMobileNav = (href: string) => {
    closeDrawer();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-[60] rounded-lg bg-[#DF7E38] px-4 py-2.5 text-sm font-semibold text-white shadow-lg"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[#E8BE5A]/45 bg-[#FFFBF4]/92 shadow-[0_10px_32px_-20px_rgba(212,132,46,0.28)] backdrop-blur-md"
            : "border-b border-[#E8BE5A]/20 bg-[#FFFBF4]/80 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Minimal Editorial Wordmark */}
          <a
            href="#top"
            className="group flex flex-col leading-none focus-visible:rounded-md"
          >
            <span className="font-serif text-xl font-semibold tracking-[0.16em] text-[#231B15] transition-colors group-hover:text-[#C86425] sm:text-2xl">
              {SITE_CONFIG.wordmark}
            </span>
            <span className="mt-1 text-[10px] font-bold tracking-[0.26em] text-[#C86425] uppercase">
              {SITE_CONFIG.brandHandle}
            </span>
          </a>

          {/* Desktop Navigation with Active Warm Indicator */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-sm font-semibold tracking-wide transition-colors ${
                    isActive
                      ? "text-[#C86425]"
                      : "text-[#66584D] hover:text-[#C86425]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-gradient-to-r from-[#DF7E38] to-[#F2B94B] transition-all duration-300 ${
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.phoneHref}
              className="hidden items-center gap-2 rounded-full border border-[#E8BE5A]/60 bg-[#FFF8E6] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#231B15] transition hover:border-[#DF7E38] hover:bg-[#FFEAD6] hover:text-[#B5541A] xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#DF7E38]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>

            <a
              href="#book"
              className="btn-sunlit-gold hidden min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold tracking-wide transition-all sm:inline-flex"
            >
              <Sparkles className="h-4 w-4 text-[#FFF4C2]" aria-hidden="true" />
              <span>Book an Event</span>
            </a>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#E8BE5A]/60 bg-[#FFF8E6] text-[#C86425] transition hover:bg-[#FFEAD6] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Native <dialog> Mobile Slide-Out Navigation Drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onClick={handleBackdropClick}
        onClose={() => setDrawerOpen(false)}
        className="mobile-drawer"
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-[#E8BE5A]/35 pb-5">
              <div>
                <p className="font-serif text-lg font-semibold tracking-[0.14em] text-[#231B15]">
                  {SITE_CONFIG.wordmark}
                </p>
                <p className="mt-0.5 text-[10px] font-bold tracking-[0.22em] text-[#C86425] uppercase">
                  {SITE_CONFIG.brandHandle}
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#E8BE5A]/55 bg-white text-[#C86425] transition hover:bg-[#FFEAD6]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-6">
              <ul className="space-y-1.5">
                {NAV_LINKS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleMobileNav(item.href);
                        }}
                        className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-semibold transition ${
                          isActive
                            ? "bg-[#FFEAD6] text-[#B5541A]"
                            : "text-[#231B15] hover:bg-[#FFF5DC] hover:text-[#C86425]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-xs text-[#DF7E38]" aria-hidden="true">
                          &rarr;
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-6">
              <a
                href="#book"
                onClick={(e) => {
                  e.preventDefault();
                  handleMobileNav("#book");
                }}
                className="btn-sunlit-gold flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition"
              >
                <Sparkles className="h-4 w-4 text-[#FFF4C2]" aria-hidden="true" />
                <span>Book an Event</span>
              </a>
            </div>
          </div>

          <div className="space-y-3 border-t border-[#E8BE5A]/35 pt-5 text-sm text-[#66584D]">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#C86425] uppercase">
              Direct Concierge
            </p>
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex min-h-[44px] items-center gap-2.5 font-semibold text-[#231B15]"
            >
              <Phone className="h-4 w-4 text-[#DF7E38]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <p className="text-xs leading-relaxed text-[#66584D]">
              {SITE_CONFIG.location}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
