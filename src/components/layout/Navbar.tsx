"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import Button from "@/components/ui/Button";

interface NavbarProps {
  onScheduleTour: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onScheduleTour }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      } 

      if (currentScrollY > 80) {
        if (currentScrollY > lastScrollY && !isMobileMenuOpen) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isMobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-[padding,background-color,border-color,box-shadow] duration-500 ${
          isScrolled
            ? "glass-nav py-3 md:py-4 shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
            : "bg-transparent py-4 md:py-6 border-b border-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col items-start select-none group">
            <span className="font-playfair text-2xl font-light tracking-[0.25em] text-text-primary group-hover:text-gold-light transition-colors duration-300">
              AVANTÉ
            </span>
            <span className="text-[7px] uppercase tracking-[0.4em] text-gold-primary -mt-1.5 group-hover:text-text-primary transition-colors duration-300">
              RESIDENCES
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  if (link.href === "#contact") {
                    e.preventDefault();
                    onScheduleTour();
                  }
                }}
                className="relative text-xs uppercase tracking-[0.2em] text-text-secondary hover:text-text-primary transition-colors duration-300 py-2 group font-semibold"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-gold-primary transition-all duration-300 group-hover:w-full group-hover:left-0 origin-center" />
              </a>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <Button
                variant="secondary"
                className="!px-7 !py-3 border-gold-primary/45 text-gold-light hover:bg-gold-primary/10"
                onClick={onScheduleTour}
              >
                Schedule A Tour
              </Button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-text-primary hover:text-gold-primary transition-colors duration-300 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 stroke-[1.25]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[1.25]" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[45] bg-primary-bg backdrop-blur-xl flex flex-col justify-center px-8 sm:px-12 py-24 lg:hidden"
            style={{ backgroundColor: "#0B0F14" }}
          >
            <div className="flex flex-col gap-8 text-left">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    if (link.href === "#contact") {
                      e.preventDefault();
                      onScheduleTour();
                    }
                  }}
                  className="font-playfair text-3xl font-light text-white hover:text-gold-primary tracking-wide transition-colors duration-300"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.08 }}
                className="mt-8"
              >
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onScheduleTour();
                  }}
                >
                  Schedule A Tour
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
