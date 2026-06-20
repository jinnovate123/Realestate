"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, Crown, Building2, Users, Award } from "lucide-react";
import Button from "@/components/ui/Button";

interface HeroProps {
  onWatchVideo?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onWatchVideo }) => {
  return (
    <section className="relative w-full bg-primary-bg select-none">
      {/* Background Image - fixed height = 100dvh, does NOT extend to stats bar */}
      <div className="absolute top-0 left-0 right-0 h-[100dvh] z-0 overflow-hidden">
        <Image
          src="/images/hero.jpg"
          alt="Luxury Mansion Exterior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-x-[-1.05] scale-y-[1.05] animate-[subtle-zoom_20s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-bg/75 via-primary-bg/40 to-primary-bg" />
      </div>

      {/* Hero Content — min 100dvh tall, content vertically centered */}
      <div className="relative z-10 min-h-[100dvh] max-w-[1400px] mx-auto w-full px-6 md:px-12 flex flex-col justify-center pt-24 pb-32 md:pb-24">
        <div className="max-w-4xl text-left">
          {/* Tagline */}
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs md:text-sm font-semibold uppercase tracking-[0.35em] text-gold-primary mb-6 block"
          >
            Exclusive Collection
          </motion.span>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-playfair text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light text-text-primary tracking-wide leading-[1.1] mb-6 md:mb-8"
          >
            Where Luxury <br />
            <span className="italic">Meets Lifestyle</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm md:text-base text-text-secondary font-light max-w-xl leading-relaxed mb-10 md:mb-12"
          >
            A landmark tower of ultra-luxury residences on Sindhu Bhavan Road, Ahmedabad.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 sm:gap-8"
          >
            <a href="#residences">
              <Button variant="primary" className="!px-8 !py-4 flex items-center gap-3">
                Explore Residences
                <span className="text-sm font-semibold translate-y-[-1px]">&rarr;</span>
              </Button>
            </a>

            <button
              onClick={onWatchVideo}
              className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-semibold text-text-primary hover:text-gold-primary transition-all duration-300 group py-3 focus:outline-none cursor-pointer"
            >
              <span className="w-9 h-9 flex items-center justify-center border border-text-primary/30 rounded-full group-hover:border-gold-primary group-hover:bg-gold-primary group-hover:text-primary-bg transition-all duration-300">
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </span>
              Watch Video
            </button>
          </motion.div>
        </div>
      </div>

      {/* Statistics Bar — overlaps the bottom of Hero and top of the next section */}
      <div className="absolute bottom-0 left-0 right-0 z-20 translate-y-1/2 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto bg-[#0B0F14] border border-white/10 py-8 px-6 sm:px-8 md:px-12 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-4 sm:gap-x-8 lg:gap-0 lg:divide-x lg:divide-border-gold/15">

            {/* Stat 1 */}
            <div className="flex items-center gap-3 sm:gap-5 lg:pr-8">
              <Crown className="w-7 h-7 sm:w-9 sm:h-9 text-gold-primary stroke-[1.25] shrink-0" />
              <div className="flex flex-col">
                <span className="font-playfair text-xl sm:text-2xl md:text-3xl font-light text-gold-primary leading-tight">15+</span>
                <span className="text-[10px] md:text-xs font-light text-text-secondary/85 leading-normal">Years of Excellence</span>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-3 sm:gap-5 lg:px-8">
              <Building2 className="w-7 h-7 sm:w-9 sm:h-9 text-gold-primary stroke-[1.25] shrink-0" />
              <div className="flex flex-col">
                <span className="font-playfair text-xl sm:text-2xl md:text-3xl font-light text-gold-primary leading-tight">320+</span>
                <span className="text-[10px] md:text-xs font-light text-text-secondary/85 leading-normal">Premium Properties</span>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-3 sm:gap-5 lg:px-8">
              <Users className="w-7 h-7 sm:w-9 sm:h-9 text-gold-primary stroke-[1.25] shrink-0" />
              <div className="flex flex-col">
                <span className="font-playfair text-xl sm:text-2xl md:text-3xl font-light text-gold-primary leading-tight">98%</span>
                <span className="text-[10px] md:text-xs font-light text-text-secondary/85 leading-normal">Client Satisfaction</span>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex items-center gap-3 sm:gap-5 lg:pl-8">
              <Award className="w-7 h-7 sm:w-9 sm:h-9 text-gold-primary stroke-[1.25] shrink-0" />
              <div className="flex flex-col">
                <span className="font-playfair text-xl sm:text-2xl md:text-3xl font-light text-gold-primary leading-tight">25+</span>
                <span className="text-[10px] md:text-xs font-light text-text-secondary/85 leading-normal">Industry Awards</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Keyframe animation */}
      <style jsx global>{`
        @keyframes subtle-zoom {
          0%   { transform: scaleX(-1.03) scaleY(1.03) translate(0px, 0px); }
          100% { transform: scaleX(-1.08) scaleY(1.08) translate(3px, -3px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
