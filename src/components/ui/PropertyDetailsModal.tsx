"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, BedDouble, Bath, Maximize2, Calendar, Building2, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { Property } from "@/types/property";

interface PropertyDetailsModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  onScheduleTour: (propertyName: string) => void;
}

export const PropertyDetailsModal: React.FC<PropertyDetailsModalProps> = ({
  property,
  isOpen,
  onClose,
  onScheduleTour,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Reset image index when modal opens or property changes in render phase
  const [prevPropertyId, setPrevPropertyId] = useState<string | null>(null);
  const [prevIsOpen, setPrevIsOpen] = useState(false);

  if ((property && property.id !== prevPropertyId) || isOpen !== prevIsOpen) {
    setPrevPropertyId(property ? property.id : null);
    setPrevIsOpen(isOpen);
    setCurrentImageIndex(0);
  }
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Support ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!property) return null;

  // Formatting helper for title casing the dropdown value
  const getSelectValueName = (name: string) => {
    if (name === "2 BHK PREMIUM SUITE") return "2 BHK Premium Suite";
    if (name === "3 BHK LUXURY RESIDENCE") return "3 BHK Luxury Residence";
    if (name === "3 BHK GRANDE SUITE") return "3 BHK Grande Suite";
    if (name === "4 BHK SIGNATURE RESIDENCE") return "4 BHK Signature Residence";
    if (name === "4 BHK PRESIDENTIAL DUPLEX") return "4 BHK Presidential Duplex";
    if (name === "5 BHK SKY MANSION") return "5 BHK Sky Mansion";
    if (name === "SKY PENTHOUSE (BESPOKE)") return "Sky Penthouse (Bespoke)";
    if (name === "SIGNATURE TRIPLEX") return "Signature Triplex";
    return name;
  };

  const getRoomLabel = (index: number, total: number) => {
    if (index === 0) return "Living Lounge";
    if (index === 1) return "Master Suite";
    if (index === 2) return "Culinary Studio";
    if (index === 3) return "Ensuite Bathroom";
    return total === 5 ? "Viewing Deck" : `Interior Space ${index + 1}`;
  };

  const handleScheduleClick = () => {
    const formattedName = getSelectValueName(property.name);
    onScheduleTour(formattedName);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B0F14]/85 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl bg-[#171D27]/95 backdrop-blur-2xl border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden z-10 grid grid-cols-1 lg:grid-cols-12 rounded-none"
          >
            {/* Ambient Lighting Refraction */}
            <div className="absolute -top-20 -left-20 w-44 h-44 bg-gold-primary/10 rounded-full blur-[80px] pointer-events-none z-0" />
            <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-gold-primary/10 rounded-full blur-[80px] pointer-events-none z-0" />

            {/* Float Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-text-secondary hover:text-gold-primary bg-black/40 hover:bg-black/60 p-2.5 rounded-full border border-white/5 hover:border-gold-primary/30 transition-all duration-300 z-30 focus:outline-none cursor-pointer"
              aria-label="Close details modal"
            >
              <X className="w-4 h-4 stroke-[2]" />
            </button>

            {/* Left Column: Property Cover Image Slider */}
            <div className="relative col-span-1 lg:col-span-5 h-[280px] sm:h-[350px] lg:h-auto min-h-[300px] overflow-hidden bg-[#0B0F14] z-10 group/slider">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={property.images ? property.images[currentImageIndex] : property.image}
                    alt={`${property.name} - ${getRoomLabel(currentImageIndex, property.images?.length || 1)}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-1000 scale-102 hover:scale-105"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none z-10" />

              {/* Navigation Arrows */}
              {property.images && property.images.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex((prev) => 
                        prev === 0 ? property.images.length - 1 : prev - 1
                      );
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-8 h-8 rounded-full bg-black/45 backdrop-blur-md border border-white/10 text-white hover:bg-gold-primary hover:text-primary-bg transition-all duration-300 cursor-pointer opacity-100 lg:opacity-0 lg:group-hover/slider:opacity-100 focus:outline-none"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex((prev) => 
                        prev === property.images.length - 1 ? 0 : prev + 1
                      );
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-8 h-8 rounded-full bg-black/45 backdrop-blur-md border border-white/10 text-white hover:bg-gold-primary hover:text-primary-bg transition-all duration-300 cursor-pointer opacity-100 lg:opacity-0 lg:group-hover/slider:opacity-100 focus:outline-none"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
              
              {/* Corner Location & Current Slide Tag */}
              <div className="absolute bottom-6 left-6 z-20 pointer-events-none">
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-primary block mb-1">
                  {getRoomLabel(currentImageIndex, property.images?.length || 1)}
                </span>
                <p className="font-playfair text-xl font-light text-white tracking-wide">
                  {currentImageIndex + 1} / {property.images?.length || 1}
                </p>
              </div>

              {/* Dots Indicator */}
              {property.images && property.images.length > 1 && (
                <div className="absolute bottom-6 right-6 z-20 flex gap-1.5 bg-black/25 backdrop-blur-sm px-2.5 py-1.5 rounded-full border border-white/5">
                  {property.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex(idx);
                      }}
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === currentImageIndex ? "bg-gold-primary scale-125" : "bg-white/40 hover:bg-white/70"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Copy Details */}
            <div className="col-span-1 lg:col-span-7 p-5 sm:p-6 md:p-8 flex flex-col justify-between z-10 relative">
              {/* Header Title */}
              <div>
                <span className="text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.35em] text-gold-primary mb-2 block">
                  {property.location}
                </span>
                <h3 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-light text-text-primary tracking-wide leading-tight mb-2">
                  {property.name}
                </h3>
                <div className="text-xl font-semibold text-gold-primary tracking-wide mb-4">
                  {property.price}
                </div>

                {/* Specs Box Grid */}
                <div className="grid grid-cols-4 gap-2 md:gap-3 mb-5">
                  {/* Beds */}
                  <div className="border border-white/10 bg-white/[0.01] p-1.5 md:p-2.5 text-center flex flex-col items-center justify-center">
                    <BedDouble className="w-4 h-4 text-gold-primary stroke-[1.25] mb-1.5" />
                    <span className="font-playfair text-sm md:text-base text-text-primary font-light">
                      {property.beds}
                    </span>
                    <span className="text-[8px] uppercase tracking-wider text-text-secondary/60 mt-0.5">
                      Beds
                    </span>
                  </div>
                  {/* Baths */}
                  <div className="border border-white/10 bg-white/[0.01] p-1.5 md:p-2.5 text-center flex flex-col items-center justify-center">
                    <Bath className="w-4 h-4 text-gold-primary stroke-[1.25] mb-1.5" />
                    <span className="font-playfair text-sm md:text-base text-text-primary font-light">
                      {property.baths}
                    </span>
                    <span className="text-[8px] uppercase tracking-wider text-text-secondary/60 mt-0.5">
                      Baths
                    </span>
                  </div>
                  {/* Area */}
                  <div className="border border-white/10 bg-white/[0.01] p-1.5 md:p-2.5 text-center flex flex-col items-center justify-center">
                    <Maximize2 className="w-4 h-4 text-gold-primary stroke-[1.25] mb-1.5" />
                    <span className="font-playfair text-sm md:text-base text-text-primary font-light">
                      {property.sqft}
                    </span>
                    <span className="text-[8px] uppercase tracking-wider text-text-secondary/60 mt-0.5">
                      Sq.Ft
                    </span>
                  </div>
                  {/* Built Year */}
                  <div className="border border-white/10 bg-white/[0.01] p-1.5 md:p-2.5 text-center flex flex-col items-center justify-center">
                    <Calendar className="w-4 h-4 text-gold-primary stroke-[1.25] mb-1.5" />
                    <span className="font-playfair text-sm md:text-base text-text-primary font-light">
                      {property.year}
                    </span>
                    <span className="text-[8px] uppercase tracking-wider text-text-secondary/60 mt-0.5">
                      Built
                    </span>
                  </div>
                </div>

                {/* Description Narrative */}
                <p className="text-xs md:text-sm font-light text-text-secondary/85 leading-relaxed mb-4">
                  {property.description}
                </p>

                {/* Architect Info */}
                <div className="flex items-center gap-2 text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-text-secondary/60 mb-4">
                  <Building2 className="w-3.5 h-3.5 text-gold-primary/80 stroke-[1.5]" />
                  <span>Design Architect: <strong className="text-text-primary font-medium">{property.architect}</strong></span>
                </div>

                {/* Amenities Highlights */}
                <div className="border-t border-white/10 pt-4">
                  <span className="text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-light mb-2 block">
                    Estate Privileges
                  </span>
                  <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                    {property.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-center gap-2.5 text-xs text-text-secondary/90 font-light">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-primary shrink-0 stroke-[1.5]" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Trigger Button */}
              <div className="mt-6 md:mt-8">
                <button
                  onClick={handleScheduleClick}
                  className="group flex items-center justify-between w-full h-[54px] bg-gold-primary hover:bg-gold-light text-primary-bg text-[10px] font-semibold tracking-[0.2em] uppercase transition-all duration-500 hover:shadow-[0_0_30px_rgba(200,169,107,0.3)] px-6 rounded-none cursor-pointer"
                >
                  <span>Request Bespoke Private Tour</span>
                  <span className="text-sm transition-transform duration-300 group-hover:translate-x-1.5">&rarr;</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PropertyDetailsModal;
