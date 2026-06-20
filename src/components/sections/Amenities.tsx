"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Waves, Car, Shield, Dumbbell, Leaf, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const AMENITIES_DATA = [
  {
    id: "1",
    name: "Infinity Pool",
    icon: Waves,
    fullName: "Sky Lap Infinity Pool",
    image: "/images/property-2.jpg",
    description: "Hovering 120 feet above the Sindhu Bhavan Road skyline, our negative-edge infinity pool offers temperature-controlled waters, submerged private loungers, and dedicated poolside attendant service.",
    highlights: ["SBR Skyline Views", "Climate-Controlled", "Sunken Loungers"]
  },
  {
    id: "2",
    name: "Valet & Parking",
    icon: Car,
    fullName: "EV-Integrated Smart Parking",
    image: "/images/property-4.jpg",
    description: "Automated, biometric-secured multi-tier parking suites equipped with ultra-fast electric vehicle charging docks, a private chauffeur waiting lounge, and contactless valet synchronization.",
    highlights: ["Biometric Access", "High-Speed EV Chargers", "Contactless Valet"]
  },
  {
    id: "3",
    name: "Smart Home",
    icon: Cpu,
    fullName: "Crestron® Automation Suites",
    image: "/images/kitchen.jpg",
    description: "Every residence features integrated voice and panel controls for multi-zone climate scheduling, motorized custom blackout drapes, automated mood lighting scenes, and high-fidelity spatial audio.",
    highlights: ["Crestron® Core Hub", "Spatial Audio Pre-wired", "Smart Lighting Scenes"]
  },
  {
    id: "4",
    name: "Elite Security",
    icon: Shield,
    fullName: "Triple-Tier Fortified Security",
    image: "/images/property-1.jpg",
    description: "A private high-security compound with thermal CCTV monitoring, biometric lobby checkpoints, absolute lift-access restriction to your personal floor, and round-the-clock patrol units.",
    highlights: ["Biometric Lift Access", "Thermal CCTV Scanning", "24/7 Security Patrol"]
  },
  {
    id: "5",
    name: "Wellness Gym",
    icon: Dumbbell,
    fullName: "Olympic-Standard Wellness Center",
    image: "/images/about.jpg",
    description: "A high-performance training sanctuary featuring Technogym® smart machines, dedicated stretching and pilates decks, private steam chambers, and an in-house wellness juice bar.",
    highlights: ["Technogym® Machines", "Yoga & Pilates Decks", "Private Steam Rooms"]
  },
  {
    id: "6",
    name: "Zen Garden",
    icon: Leaf,
    fullName: "Manicured Zen Sky Gardens",
    image: "/images/location.jpg",
    description: "A serene outdoor sanctuary landscaped with native flora, trickling water fountains, private reading cabanas, reflexology walkways, and sunset viewing decks.",
    highlights: ["Reflexology Walk", "Private Reading Cabanas", "Sunset Viewing Decks"]
  }
];

export const Amenities: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeAmenity = AMENITIES_DATA[activeIndex];

  return (
    <section id="amenities" className="py-24 md:py-32 bg-[#F5F2EB] border-b border-border-gold/15 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col">

        {/* Section Header */}
        <div className="text-center flex flex-col items-center mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.3em] text-gold-primary mb-4 block">
            World-Class Amenities
          </span>
          <h2 className="font-playfair text-3xl md:text-5xl font-light text-[#1C1E22] leading-tight tracking-wide">
            Designed For Elevated Living
          </h2>
        </div>

        {/* Main layout: stacked on mobile, side-by-side on lg */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 w-full items-stretch">

          {/* Tab Navigation */}
          <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
            {AMENITIES_DATA.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeIndex === idx;

              return (
                <div
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex items-center justify-between p-4 sm:p-5 transition-all duration-500 border cursor-pointer select-none ${
                    isActive
                      ? "border-gold-primary bg-white shadow-[0_15px_30px_rgba(200,169,107,0.1)] border-l-[4px] border-l-gold-primary pl-4 sm:pl-[17px]"
                      : "border-border-gold/15 bg-white/40 hover:bg-white/70 border-l-[4px] border-l-transparent hover:border-l-gold-primary/40"
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className={`text-[10px] font-mono tracking-wider font-semibold transition-colors duration-500 ${
                      isActive ? "text-gold-primary" : "text-[#8A8E94] group-hover:text-gold-primary/70"
                    }`}>
                      0{idx + 1}
                    </span>
                    <span className={`font-sans text-xs sm:text-sm font-semibold tracking-[0.1em] sm:tracking-[0.15em] uppercase transition-colors duration-500 ${
                      isActive ? "text-[#1C1E22]" : "text-[#4A4D52] group-hover:text-gold-primary"
                    }`}>
                      {item.name}
                    </span>
                  </div>

                  <div className={`p-1.5 transition-all duration-500 ${
                    isActive ? "text-gold-primary" : "text-[#8A8E94]/70 group-hover:text-gold-primary"
                  }`}>
                    <Icon className="w-5 h-5 stroke-[1.25]" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Image Preview Card */}
          <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[420px] lg:min-h-[520px] overflow-hidden flex flex-col justify-end bg-[#0B0F14] border border-border-gold/15">

            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={activeAmenity.image}
                    alt={activeAmenity.fullName}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    priority
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Content Overlay */}
            <motion.div
              key={activeIndex + "-card"}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 p-5 sm:p-8 md:p-10 m-3 sm:m-5 bg-black/65 backdrop-blur-md border border-white/10 text-white flex flex-col items-start gap-3"
            >
              <span className="text-[8px] sm:text-[9px] font-semibold tracking-[0.3em] text-gold-primary uppercase block">
                Exclusive Privilege
              </span>

              <h3 className="font-playfair text-lg sm:text-xl md:text-2xl font-light text-white tracking-wide leading-snug">
                {activeAmenity.fullName}
              </h3>

              <p className="text-[11px] sm:text-xs md:text-sm font-light text-white/70 leading-relaxed max-w-2xl">
                {activeAmenity.description}
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full mt-2 pt-4 border-t border-white/10">
                {activeAmenity.highlights.map((bullet, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-primary shrink-0" />
                    <span className="text-[9px] md:text-[10px] font-semibold text-white/90 uppercase tracking-widest leading-none">
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;
