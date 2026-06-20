"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline";
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  children,
  className = "",
  ...props
}) => {
  const baseStyles =
    "relative px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 focus:outline-none select-none rounded-none";

  const variants = {
    primary:
      "bg-gold-primary text-primary-bg hover:bg-gold-light hover:shadow-[0_0_30px_rgba(200,169,107,0.4)] border border-transparent",
    secondary:
      "bg-transparent text-text-primary border border-border-gold hover:border-gold-primary hover:bg-gold-primary/5 hover:shadow-[0_0_20px_rgba(200,169,107,0.15)]",
    outline:
      "bg-transparent text-text-secondary hover:text-text-primary border-b border-border-gold hover:border-gold-primary px-0 py-2",
  };

  return (
    <motion.button
      whileHover={variant !== "outline" ? { scale: 1.02 } : {}}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
