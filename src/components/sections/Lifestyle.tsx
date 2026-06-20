"use client";

import React, { useState } from "react";
import Image from "next/image";
import LocationMapModal from "@/components/ui/LocationMapModal";

interface LifestyleProps {
  onScheduleTour: () => void;
}

export const Lifestyle: React.FC<LifestyleProps> = ({ onScheduleTour }) => {
  const [isMapOpen, setIsMapOpen] = useState(false);

  return (
    <section id="neighborhood" className="w-full bg-[#0B0F14] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 w-full">

        {/* Card 1: Connectivity Map */}
        <div className="group relative w-full h-[400px] sm:h-[450px] lg:h-[480px] overflow-hidden bg-[#0B0F14]">
          {/* Image */}
          <Image
            src="/images/location.jpg"
            alt="City Connectivity"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
            className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/70 to-[#0B0F14]/20 z-10" />

          {/* Content */}
          <div className="absolute inset-0 z-20 px-6 sm:px-10 md:px-14 lg:px-16 flex flex-col justify-end pb-10 sm:justify-center sm:pb-0">
            <div className="w-full max-w-[400px] flex flex-col items-start">
              <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gold-primary mb-3 block">
                PRIME CONNECTIVITY
              </span>
              <h3 className="font-playfair text-3xl sm:text-4xl font-light text-white leading-[1.2] tracking-wide mb-4">
                Live Where It<br />All Connects
              </h3>
              <p className="text-sm font-light text-white/70 leading-relaxed mb-6">
                AVANTÉ Residences stands on Sindhu Bhavan Road, putting you at the heart of Ahmedabad&apos;s premier high-street, luxury retail, and fine dining.
              </p>
              <button
                onClick={() => setIsMapOpen(true)}
                className="group/btn flex items-center justify-between w-full sm:w-[250px] h-[50px] border border-gold-primary/60 hover:border-gold-primary text-gold-primary text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 hover:bg-gold-primary/10 pl-6 pr-5 cursor-pointer"
              >
                <span>Explore Location Map</span>
                <span className="text-base transition-transform duration-300 group-hover/btn:translate-x-1.5">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Card 2: Kitchen / Private Viewing */}
        <div className="group relative w-full h-[400px] sm:h-[450px] lg:h-[480px] overflow-hidden bg-[#0B0F14]">
          {/* Image */}
          <Image
            src="/images/kitchen.jpg"
            alt="Luxury Kitchen Interior"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/70 to-[#0B0F14]/20 z-10" />

          {/* Content */}
          <div className="absolute inset-0 z-20 px-6 sm:px-10 md:px-14 lg:px-16 flex flex-col justify-end pb-10 sm:justify-center sm:pb-0">
            <div className="w-full max-w-[400px] flex flex-col items-start">
              <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gold-primary mb-3 block">
                PRIVATE VIEWINGS
              </span>
              <h3 className="font-playfair text-3xl sm:text-4xl font-light text-white leading-[1.2] tracking-wide mb-4">
                Experience It<br />In Person
              </h3>
              <p className="text-sm font-light text-white/70 leading-relaxed mb-6">
                Schedule a private tour and discover a new standard of luxury living.
              </p>
              <button
                onClick={onScheduleTour}
                className="group/btn flex items-center justify-between w-full sm:w-[250px] h-[50px] border border-gold-primary/60 hover:border-gold-primary text-gold-primary text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 hover:bg-gold-primary/10 pl-6 pr-5 cursor-pointer"
              >
                <span>Schedule A Tour</span>
                <span className="text-base transition-transform duration-300 group-hover/btn:translate-x-1.5">→</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      <LocationMapModal isOpen={isMapOpen} onClose={() => setIsMapOpen(false)} />
    </section>
  );
};

export default Lifestyle;
