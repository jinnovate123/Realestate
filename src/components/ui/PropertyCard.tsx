"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Property } from "@/types/property";

interface PropertyCardProps {
  property: Property;
  index: number;
  onClick?: () => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, index, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className="group relative w-full aspect-[3/4] overflow-hidden bg-[#0B0F14] rounded-none cursor-pointer"
    >
      {/* Background Image: Full Card Area */}
      <Image
        src={property.image}
        alt={property.name}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
      />

      {/* Dark Overlay Gradient (fades to solid black at the bottom) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

      {/* Text Content: Absolute positioned at the bottom */}
      <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end items-start">
        
        {/* Property Name */}
        <h3 className="font-sans text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-white mb-1.5 group-hover:text-gold-light transition-colors duration-300">
          {property.name}
        </h3>

        {/* Location */}
        <span className="text-[11px] md:text-xs text-[#B8BDC7] font-light mb-3">
          {property.location}
        </span>

        {/* Price */}
        <span className="text-sm font-semibold text-gold-primary tracking-wider mb-6">
          {property.price}
        </span>

        {/* View Details CTA */}
        <div className="flex items-center text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-semibold text-white/95">
          <span>View Details</span>
          <span className="text-gold-primary ml-2 text-xs transition-transform duration-300 group-hover:translate-x-1">
            &rarr;
          </span>
        </div>

      </div>
    </motion.div>
  );
};

export default PropertyCard;
