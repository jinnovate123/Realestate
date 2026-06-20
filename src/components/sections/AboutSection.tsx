"use client";

import React, { useState } from "react";
import Image from "next/image";
import BuilderStoryModal from "@/components/ui/BuilderStoryModal";

export const AboutSection: React.FC = () => {
  const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);

  return (
    <section id="about" className="py-20 md:py-32 bg-[#0B0F14] border-y border-border-gold/15 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center">

        {/* Left Column: Image */}
        <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src="/images/about.jpg"
            alt="Luxury Interior Living Room"
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/20 to-transparent" />
        </div>

        {/* Right Column: Copy */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold-primary mb-4">
            ABOUT AVANTÉ
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6 leading-[1.15] tracking-wide">
            Building More <br />
            Than Homes
          </h2>

          <p className="text-sm md:text-base font-light text-white/70 leading-relaxed mb-8 max-w-lg">
            At AVANTÉ Residences, we craft more than beautiful spaces – we create elevated lifestyles. Every detail is designed to inspire, connect, and elevate everyday living in Ahmedabad&apos;s premier location.
          </p>

          <button
            onClick={() => setIsStoryModalOpen(true)}
            className="group/btn flex items-center justify-between w-full sm:w-[200px] h-[50px] border border-gold-primary/60 hover:border-gold-primary text-gold-primary text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 hover:bg-gold-primary/10 hover:shadow-[0_0_15px_rgba(200,169,107,0.15)] pl-6 pr-5 cursor-pointer"
          >
            <span>OUR STORY</span>
            <span className="text-base transition-transform duration-300 group-hover/btn:translate-x-1.5">&rarr;</span>
          </button>
        </div>

      </div>

      <BuilderStoryModal isOpen={isStoryModalOpen} onClose={() => setIsStoryModalOpen(false)} />
    </section>
  );
};

export default AboutSection;
