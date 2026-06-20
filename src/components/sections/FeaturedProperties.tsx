"use client";

import React, { useState } from "react";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { properties } from "@/data/properties";
import { Property } from "@/types/property";

interface FeaturedPropertiesProps {
  onScheduleTour?: () => void;
  onSelectProperty?: (property: Property) => void;
}

export const FeaturedProperties: React.FC<FeaturedPropertiesProps> = ({ onSelectProperty }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const visibleProperties = isExpanded ? properties : properties.slice(0, 4);

  return (
    <section id="residences" className="pt-32 pb-20 md:pt-44 md:pb-32 bg-[#F5F2EB] border-y border-border-gold/15">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 md:mb-16 gap-4">
          <div className="flex flex-col items-start">
            <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.3em] text-gold-primary mb-4 block">
              Residence Configurations
            </span>
            <h2 className="font-playfair text-3xl md:text-5xl font-light text-[#1C1E22] leading-[1.25] tracking-wide">
              Bespoke Suites, <br />
              Crafted Layouts.
            </h2>
          </div>
          <div className="shrink-0">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-[#1C1E22] hover:text-gold-primary transition-colors duration-300 flex items-center gap-2 group bg-transparent border-none cursor-pointer focus:outline-none"
            >
              {isExpanded ? "Show Fewer Configurations" : "View All Configurations"}
              <span className={`text-sm transition-transform duration-300 ${isExpanded ? "rotate-90" : "group-hover:translate-x-1"}`}>&rarr;</span>
            </button>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {visibleProperties.map((property, idx) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={idx}
              onClick={() => onSelectProperty && onSelectProperty(property)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
