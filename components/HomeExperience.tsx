"use client";

import LenisProvider from "@/components/LenisProvider";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import BookingModal from "@/components/BookingModal";
import FaqSection from "@/components/sections/FaqSection";
import ContactFooter from "@/components/sections/ContactFooter";

export default function HomeExperience() {
  return (
    <LenisProvider>
      <Preloader />
      <CustomCursor />
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <MarqueeStrip />
        <AboutSection />
        <ServicesSection />
        <GallerySection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <ContactFooter />
      <BookingModal />
    </LenisProvider>
  );
}
