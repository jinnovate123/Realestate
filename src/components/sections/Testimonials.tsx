"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  residence: string;
}

const testimonials: Testimonial[] = [
  {
    id: "test-1",
    quote: "AVANTÉ's team understands that architectural excellence is only half the equation; absolute discretion and flawless project management are what make them the premier developer for modern families.",
    author: "Amit Patel",
    role: "Managing Director, SBR Capital Solutions",
    residence: "Owner of Signature Triplex",
  },
  {
    id: "test-2",
    quote: "Every detail, from the acoustics of the media room to the choice of natural Volakas marble, reflects an uncompromising dedication to sensory harmony. Living in an AVANTÉ residence is a daily art experience.",
    author: "Nisha Mehta",
    role: "Architectural Designer & Consultant",
    residence: "Owner of Sky Penthouse",
  },
  {
    id: "test-3",
    quote: "The acquisition of our sky mansion on Sindhu Bhavan Road was seamless. Their relationship team handled custom layout selections pre-delivery with absolute precision. A world-class luxury project.",
    author: "Vikram Shah",
    role: "Founder, Elite Tech Ventures",
    residence: "Owner of 5 BHK Sky Mansion",
  },
];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="py-24 md:py-32 bg-primary-bg overflow-hidden border-t border-border-gold/15">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col items-center">
        {/* Section Heading */}
        <SectionHeading
          tag="Client Voices"
          title="The AVANTÉ Experience"
          subtitle="Hear from those who have chosen our signature residences as their personal sanctuary."
          align="center"
          className="mb-12 md:mb-20"
        />

        {/* Carousel Container */}
        <div className="w-full max-w-4xl relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center px-6 md:px-16"
            >
              {/* Quote Icon */}
              <Quote className="w-12 h-12 text-gold-primary/30 mb-8 stroke-[1]" />
              
              {/* Review Text */}
              <p className="font-cormorant text-2xl md:text-3xl lg:text-4xl font-light text-text-primary italic leading-relaxed tracking-wide mb-10 max-w-3xl">
                &ldquo;{testimonials[activeIndex].quote}&rdquo;
              </p>
              
              {/* Client Info */}
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-primary block mb-1">
                {testimonials[activeIndex].author}
              </span>
              <span className="text-[10px] uppercase tracking-[0.15em] text-gold-primary block mb-1">
                {testimonials[activeIndex].role}
              </span>
              <span className="text-[10px] uppercase tracking-[0.15em] text-text-secondary/60 block">
                {testimonials[activeIndex].residence}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center gap-6 mt-12">
            <button
              onClick={prevTestimonial}
              className="p-3 bg-secondary-bg hover:bg-gold-primary hover:text-primary-bg border border-border-gold/25 transition-all duration-300 rounded-none focus:outline-none"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Pagination Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? "bg-gold-primary w-6" : "bg-border-gold/40"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 bg-secondary-bg hover:bg-gold-primary hover:text-primary-bg border border-border-gold/25 transition-all duration-300 rounded-none focus:outline-none"
              aria-label="Next review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
