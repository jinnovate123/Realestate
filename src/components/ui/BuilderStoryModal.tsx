"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { X, Award, ShieldCheck, Landmark, Calendar, Trophy, ChevronRight } from "lucide-react";

interface BuilderStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Milestone {
  year: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export const BuilderStoryModal: React.FC<BuilderStoryModalProps> = ({ isOpen, onClose }) => {
  
  // Close modal on Escape key press and lock background scrolling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const milestones: Milestone[] = [
    {
      year: "2011",
      title: "The Inception",
      desc: "AVANTÉ Group was founded in Ahmedabad with a core vision: to build bespoke architectural statements rather than generic spaces.",
      icon: <Landmark className="w-4 h-4 text-gold-primary" />
    },
    {
      year: "2015",
      title: "Commercial & Retail Excellence",
      desc: "Delivered SBR's first high-end commercial boutique park, catalyzing Sindhu Bhavan Road's transformation into a luxury hub.",
      icon: <Award className="w-4 h-4 text-gold-primary" />
    },
    {
      year: "2020",
      title: "The Trust Benchmark",
      desc: "Crossed 2 Million Sq.Ft of luxury residential handovers, securing a 98% on-time delivery rate across Ahmedabad.",
      icon: <ShieldCheck className="w-4 h-4 text-gold-primary" />
    },
    {
      year: "2025",
      title: "AVANTÉ Residences Launch",
      desc: "Unveiling SBR's flagship super-luxury tower. Synthesizing imported Volakas marble, private elevators, and automated sky mansions.",
      icon: <Trophy className="w-4 h-4 text-gold-primary" />
    }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 select-none">
          {/* Glassmorphic Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary-bg/95 backdrop-blur-md"
          />

          {/* Modal Card Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 35 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 35 }}
            transition={{ type: "spring", duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[1000px] h-[85dvh] md:h-[580px] bg-secondary-bg border border-border-gold/20 rounded-none shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] flex flex-col md:flex-row overflow-hidden z-10"
          >
            
            {/* Left Column: Milestones Timeline */}
            <div className="w-full md:w-[45%] bg-[#080B0F] p-6 md:p-8 border-b md:border-b-0 md:border-r border-border-gold/15 overflow-y-auto flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-gold-primary block mb-1.5">
                  Milestones Journey
                </span>
                <h4 className="font-playfair text-xl font-light text-white tracking-wider mb-8">
                  Legacy & Milestones
                </h4>

                {/* Staggered Timeline */}
                <motion.div 
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="relative pl-6 border-l border-gold-primary/20 space-y-8"
                >
                  {milestones.map((ms) => (
                    <motion.div 
                      key={ms.year} 
                      variants={itemVariants}
                      className="relative"
                    >
                      {/* Timeline Dot Indicator */}
                      <span className="absolute -left-[33px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#080B0F] border border-gold-primary flex items-center justify-center z-10 shadow-[0_0_10px_rgba(200,169,107,0.3)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-primary animate-pulse" />
                      </span>

                      {/* Timeline content */}
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="font-cormorant text-base font-bold text-gold-primary tracking-wide">
                            {ms.year}
                          </span>
                          <ChevronRight className="w-3 h-3 text-gold-primary/40" />
                          <span className="text-xs font-semibold text-white/90">
                            {ms.title}
                          </span>
                        </div>
                        <p className="text-[11px] font-light text-text-secondary leading-relaxed">
                          {ms.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Established Stamp */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-3 text-text-secondary/60">
                <Calendar className="w-4 h-4 text-gold-primary/60" />
                <span className="text-[10px] tracking-widest uppercase font-semibold">
                  ESTABLISHED 2011 IN AHMEDABAD
                </span>
              </div>
            </div>

            {/* Right Column: Founder's Vision & Corporate Stats */}
            <div className="flex-grow p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
              
              {/* Header Close */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-gold-primary">
                  The Corporate Profile
                </span>
                <button
                  onClick={onClose}
                  className="p-1 text-text-secondary hover:text-white hover:bg-white/5 transition-all duration-300 rounded-none cursor-pointer"
                  aria-label="Close Profile"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>

              {/* Group Story Info */}
              <div className="space-y-4 pr-1">
                <h3 className="font-playfair text-2xl md:text-3xl font-light text-white tracking-wide">
                  The AVANTÉ Legacy
                </h3>
                <div className="space-y-3.5 text-xs text-text-secondary font-light leading-relaxed">
                  <p>
                    AVANTÉ Group has shaped the skyline of Ahmedabad for nearly 15 years, carving a niche in luxury residential estates, high-street retail, and architectural milestones.
                  </p>
                  <p>
                    Guided by the philosophy of &ldquo;Absolute Purity,&rdquo; we select raw building blocks—such as solid basalt stones and Volakas marble slabs—directly from global quarries. We collaborate with world-leading designers to ensure every structure matches international design standards.
                  </p>
                </div>

                {/* Stat Cards Grid */}
                <div className="grid grid-cols-2 gap-3.5 pt-4">
                  
                  {/* Stat 1 */}
                  <div className="p-4 bg-[#080B0F]/50 border border-white/5 flex flex-col justify-center items-start">
                    <span className="font-playfair text-xl md:text-2xl font-light text-gold-primary leading-none mb-1.5">
                      2.8 Million+
                    </span>
                    <span className="text-[9px] uppercase tracking-wider font-semibold text-text-secondary">
                      Sq.Ft Delivered
                    </span>
                  </div>

                  {/* Stat 2 */}
                  <div className="p-4 bg-[#080B0F]/50 border border-white/5 flex flex-col justify-center items-start">
                    <span className="font-playfair text-xl md:text-2xl font-light text-gold-primary leading-none mb-1.5">
                      98%
                    </span>
                    <span className="text-[9px] uppercase tracking-wider font-semibold text-text-secondary">
                      On-Time Handovers
                    </span>
                  </div>

                  {/* Stat 3 */}
                  <div className="p-4 bg-[#080B0F]/50 border border-white/5 flex flex-col justify-center items-start">
                    <span className="font-playfair text-xl md:text-2xl font-light text-gold-primary leading-none mb-1.5">
                      15+
                    </span>
                    <span className="text-[9px] uppercase tracking-wider font-semibold text-text-secondary">
                      National Awards
                    </span>
                  </div>

                  {/* Stat 4 */}
                  <div className="p-4 bg-[#080B0F]/50 border border-white/5 flex flex-col justify-center items-start">
                    <span className="font-playfair text-xl md:text-2xl font-light text-gold-primary leading-none mb-1.5">
                      1,400+
                    </span>
                    <span className="text-[9px] uppercase tracking-wider font-semibold text-text-secondary">
                      Luxury Units Shared
                    </span>
                  </div>

                </div>
              </div>

              {/* Vision Footer Quote */}
              <div className="pt-6 border-t border-white/10 mt-6 flex flex-col">
                <p className="font-cormorant text-sm italic text-gold-light">
                  &ldquo;Luxury is not about excess; it is the absolute purity of detail, structural longevity, and the peace of mind we give to our families.&rdquo;
                </p>
                <span className="text-[9px] tracking-wider uppercase font-semibold text-text-secondary/60 mt-1">
                  — Devendra Patel, Founder & Chairman, AVANTÉ Group
                </span>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BuilderStoryModal;
