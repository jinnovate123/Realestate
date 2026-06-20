"use client";

import React from "react";
import { SOCIAL_LINKS, CONTACT_INFO, NAV_LINKS } from "@/lib/constants";
import { Send } from "lucide-react";

interface FooterProps {
  onScheduleTour: () => void;
}

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  ),
};

export const Footer: React.FC<FooterProps> = ({ onScheduleTour }) => {
  return (
    <footer className="bg-secondary-bg border-t border-border-gold/20 pt-24 pb-12 text-text-secondary">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

        {/* Column 1: Brand */}
        <div className="flex flex-col items-start">
          <a href="#" className="flex flex-col items-start select-none mb-6">
            <span className="font-playfair text-3xl font-light tracking-[0.25em] text-text-primary">
              AVANTÉ
            </span>
            <span className="text-[8px] uppercase tracking-[0.4em] text-gold-primary -mt-1.5">
              RESIDENCES
            </span>
          </a>
          <p className="text-sm font-light leading-relaxed mb-8 max-w-sm">
            Crafting architectural masterworks that redefine modern luxury living. A landmark tower of ultra-luxury residences on Sindhu Bhavan Road, Ahmedabad.
          </p>
          <div className="flex gap-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 hover:border-gold-primary text-text-secondary hover:text-gold-primary flex items-center justify-center transition-all duration-300 hover:bg-gold-primary/5 focus:outline-none"
                aria-label={link.name}
              >
                {SOCIAL_ICONS[link.name] || SOCIAL_ICONS.Instagram}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col items-start lg:pl-12">
          <h4 className="font-playfair text-lg text-text-primary font-light tracking-wide mb-6">
            Explore
          </h4>
          <ul className="flex flex-col gap-3.5 text-sm font-light">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    if (link.href === "#contact") {
                      e.preventDefault();
                      onScheduleTour();
                    }
                  }}
                  className="hover:text-gold-primary transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Resources */}
        <div className="flex flex-col items-start">
          <h4 className="font-playfair text-lg text-text-primary font-light tracking-wide mb-6">
            Documentary
          </h4>
          <ul className="flex flex-col gap-3.5 text-sm font-light">
            <li>
              <a href="#" className="hover:text-gold-primary transition-colors duration-300">
                Digital Brochure (PDF)
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gold-primary transition-colors duration-300">
                Floor Plans & Layouts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gold-primary transition-colors duration-300">
                Press & Media Kit
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gold-primary transition-colors duration-300">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact & Newsletter */}
        <div className="flex flex-col items-start">
          <h4 className="font-playfair text-lg text-text-primary font-light tracking-wide mb-6">
            Contact
          </h4>
          <p className="text-sm font-light leading-relaxed mb-4">
            {CONTACT_INFO.address}
          </p>
          <p className="text-sm font-light mb-6">
            <span
              onClick={onScheduleTour}
              className="block hover:text-gold-primary transition-colors duration-300 cursor-pointer"
            >
              {CONTACT_INFO.phone}
            </span>
            <span
              onClick={onScheduleTour}
              className="block hover:text-gold-primary transition-colors duration-300 cursor-pointer"
            >
              {CONTACT_INFO.email}
            </span>
          </p>

          {/* Newsletter subscription */}
          <div className="w-full relative mt-2">
            <input
              type="email"
              placeholder="Newsletter Signup"
              className="w-full bg-transparent border-b border-white/10 focus:border-gold-primary px-0 py-3 text-[10px] uppercase tracking-[0.2em] font-light placeholder-text-secondary/40 focus:outline-none transition-all duration-300"
            />
            <button
              className="absolute right-0 top-1/2 -translate-y-1/2 text-gold-primary hover:text-gold-light transition-colors duration-300 cursor-pointer"
              aria-label="Subscribe"
            >
              <Send className="w-3.5 h-3.5 stroke-[1.5]" />
            </button>
          </div>
        </div>

      </div>

      {/* Border line */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-[1px] bg-border-gold/10 my-8" />

      {/* Bottom section */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between text-xs font-light text-text-secondary/60 gap-4">
        <span>
          &copy; {new Date().getFullYear()} AVANTÉ RESIDENCES. All Rights Reserved.
        </span>
        <span>
          Designed in collaboration with Antigravity.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
