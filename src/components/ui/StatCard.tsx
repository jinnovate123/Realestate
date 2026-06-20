"use client";

import React from "react";
import { motion } from "framer-motion";
import { Stat } from "@/types/stat";

interface StatCardProps {
  stat: Stat;
  index: number;
}

export const StatCard: React.FC<StatCardProps> = ({ stat, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="text-center md:text-left flex flex-col justify-center border-b md:border-b-0 md:border-r border-border-gold/10 last:border-0 py-6 md:py-0 md:px-8"
    >
      <span className="font-playfair text-4xl md:text-5xl lg:text-6xl font-light text-gold-primary mb-2 tracking-wider">
        {stat.value}
      </span>
      <span className="text-xs uppercase tracking-[0.2em] font-semibold text-text-primary mb-1">
        {stat.label}
      </span>
      {stat.sublabel && (
        <span className="text-[10px] uppercase tracking-[0.15em] text-text-secondary/70">
          {stat.sublabel}
        </span>
      )}
    </motion.div>
  );
};

export default StatCard;
