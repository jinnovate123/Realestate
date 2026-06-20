"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import FeaturedProperties from "@/components/sections/FeaturedProperties";
import AboutSection from "@/components/sections/AboutSection";
import Amenities from "@/components/sections/Amenities";
import Lifestyle from "@/components/sections/Lifestyle";
import Footer from "@/components/layout/Footer";
import TourModal from "@/components/ui/TourModal";
import VideoModal from "@/components/ui/VideoModal";
import PropertyDetailsModal from "@/components/ui/PropertyDetailsModal";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { Property } from "@/types/property";

export default function Home() {
  const [isTourModalOpen, setIsTourModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [tourModalDefault, setTourModalDefault] = useState<string | undefined>(undefined);

  // Force scroll to top on mount / reload
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }
  }, []);

  const openTourModal = () => setIsTourModalOpen(true);
  const closeTourModal = () => {
    setIsTourModalOpen(false);
    setTourModalDefault(undefined);
  };

  return (
    <>
      {/* Dynamic Header */}
      <Navbar onScheduleTour={openTourModal} />

      {/* Hero Section */}
      <main className="relative z-10 w-full min-h-screen">
        <Hero onWatchVideo={() => setIsVideoModalOpen(true)} />

        {/* Featured Residences Showcase */}
        <FeaturedProperties onSelectProperty={setSelectedProperty} />

        {/* Narrative / About the Brand */}
        <AboutSection />

        {/* Dynamic Amenities / Privileges Grid */}
        <Amenities />

        {/* Curated Neighborhood / Lifestyle Cards */}
        <Lifestyle onScheduleTour={openTourModal} />
      </main>

      {/* Global Footer */}
      <Footer onScheduleTour={openTourModal} />

      {/* Modal Popup */}
      <TourModal
        isOpen={isTourModalOpen}
        onClose={closeTourModal}
        defaultResidence={tourModalDefault}
      />
      <VideoModal isOpen={isVideoModalOpen} onClose={() => setIsVideoModalOpen(false)} />
      <PropertyDetailsModal
        property={selectedProperty}
        isOpen={selectedProperty !== null}
        onClose={() => setSelectedProperty(null)}
        onScheduleTour={(propertyName) => {
          setSelectedProperty(null);
          setTourModalDefault(propertyName);
          setIsTourModalOpen(true);
        }}
      />
      <ScrollToTop />
    </>
  );
}
