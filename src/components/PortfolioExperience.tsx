"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { GallerySection } from "@/components/GallerySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";
import { FloatingConcierge } from "@/components/FloatingConcierge";
import type { EventType } from "@/lib/validation";

export function PortfolioExperience() {
  const [selectedEventType, setSelectedEventType] = useState<EventType>("Wedding");

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFBF4] text-[#231B15]">
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ServicesSection onSelectEventType={setSelectedEventType} />
          <GallerySection />
          <TestimonialsSection />
          <BookingSection
            selectedEventType={selectedEventType}
            onEventTypeChange={setSelectedEventType}
          />
        </main>
        <Footer />
        <FloatingConcierge />
      </div>
    </MotionConfig>
  );
}
