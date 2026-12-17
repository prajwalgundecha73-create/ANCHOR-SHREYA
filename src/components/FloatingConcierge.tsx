"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function FloatingConcierge() {
  const quickMessage = encodeURIComponent(
    "Hello Anchor Shreyaa! I would like to inquire about hosting an upcoming event."
  );

  return (
    <a
      href={`${SITE_CONFIG.whatsappHref}?text=${quickMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Anchor Shreyaa on WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#F2C96B]/80 bg-gradient-to-r from-[#247A57] to-[#2F8D66] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_-8px_rgba(36,122,87,0.48)] transition-all hover:-translate-y-0.5 hover:from-[#DF7E38] hover:to-[#D49D2E] sm:right-6 sm:bottom-6 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 text-[#FFF4C2]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Concierge</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
