"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Phone, Mail, Clock, CheckCircle, ChevronDown } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";
import { sendLeadEmail } from "@/app/actions/email";

interface TourModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultResidence?: string;
}

export const TourModal: React.FC<TourModalProps> = ({ isOpen, onClose, defaultResidence }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    residence: "3 BHK Luxury Residence",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Pre-fill selected residence and reset submission status on modal open/close
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  const [prevDefaultResidence, setPrevDefaultResidence] = useState(defaultResidence);

  if (isOpen !== prevIsOpen || defaultResidence !== prevDefaultResidence) {
    setPrevIsOpen(isOpen);
    setPrevDefaultResidence(defaultResidence);
    if (isOpen && defaultResidence) {
      setFormData((prev) => ({ ...prev, residence: defaultResidence }));
    }
    if (!isOpen) {
      setIsSubmitted(false);
    }
  }

  // Prevent scroll when modal is open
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const result = await sendLeadEmail({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        residence: formData.residence,
        message: formData.message,
      });

      if (result.success) {
        setIsSubmitted(true);
        // Clear/Reset form fields on success
        setFormData({
          name: "",
          email: "",
          phone: "",
          residence: defaultResidence || "3 BHK Luxury Residence",
          message: "",
        });
      } else {
        alert(`Failed to submit request: ${result.message}`);
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B0F14]/75 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Panel with Glassmorphic styling */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl bg-[#171D27]/55 backdrop-blur-2xl border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.85)] overflow-hidden z-10 grid grid-cols-1 md:grid-cols-12 rounded-none"
          >
            {/* Ambient gold light refractions behind glass */}
            <div className="absolute -top-20 -left-20 w-44 h-44 bg-gold-primary/10 rounded-full blur-[80px] pointer-events-none z-0" />
            <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-gold-primary/10 rounded-full blur-[80px] pointer-events-none z-0" />
            
            {/* Gloss reflection line overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.03] to-white/0 pointer-events-none z-0" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-text-secondary hover:text-gold-primary transition-colors duration-300 z-30 p-2 focus:outline-none cursor-pointer"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Left Column: Direct Contact Info (Hidden on mobile) */}
            <div className="hidden md:flex md:col-span-5 bg-[#0B0F14]/30 p-8 md:p-10 flex-col justify-between border-r border-white/10 z-10">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold-primary mb-4 block">
                  Private Access
                </span>
                <h3 className="font-playfair text-2xl font-light text-text-primary tracking-wide mb-6">
                  Schedule A Private Tour
                </h3>
                <p className="text-text-secondary/75 font-light text-xs leading-relaxed mb-8">
                  Our private client advisors will organize a bespoke walkthrough of our portfolio according to your schedule.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 text-text-secondary group">
                  <span className="p-3 bg-white/[0.02] border border-white/10 text-gold-primary rounded-none">
                    <Phone className="w-4 h-4 stroke-[1.25]" />
                  </span>
                  <div>
                    <span className="block text-[8px] uppercase tracking-[0.25em] text-text-secondary/50 font-bold mb-0.5">Call Direct</span>
                    <span className="text-xs font-light text-text-primary">{CONTACT_INFO.phone}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-text-secondary group">
                  <span className="p-3 bg-white/[0.02] border border-white/10 text-gold-primary rounded-none">
                    <Mail className="w-4 h-4 stroke-[1.25]" />
                  </span>
                  <div>
                    <span className="block text-[8px] uppercase tracking-[0.25em] text-text-secondary/50 font-bold mb-0.5">Email Desk</span>
                    <span className="text-xs font-light text-text-primary">{CONTACT_INFO.email}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-text-secondary">
                  <span className="p-3 bg-white/[0.02] border border-white/10 text-gold-primary rounded-none">
                    <Clock className="w-4 h-4 stroke-[1.25]" />
                  </span>
                  <div>
                    <span className="block text-[8px] uppercase tracking-[0.25em] text-text-secondary/50 font-bold mb-0.5">Advising Hours</span>
                    <span className="text-xs font-light text-text-primary">Mon - Sat: 9 AM - 7 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="md:col-span-7 p-8 md:p-10 flex flex-col justify-center min-h-[480px] z-10">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="modal-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Name */}
                      <div className="flex flex-col">
                        <label htmlFor="modal-name" className="text-[10px] uppercase tracking-[0.25em] text-gold-primary/80 font-medium mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          id="modal-name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-white/[0.02] border-b border-white/10 focus:border-gold-primary px-3 py-3 text-sm font-light text-text-primary focus:outline-none transition-all duration-300 placeholder-white/20 hover:bg-white/[0.04]"
                          placeholder="Alexander Vance"
                        />
                      </div>

                      {/* Email & Phone grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                        <div className="flex flex-col">
                          <label htmlFor="modal-email" className="text-[10px] uppercase tracking-[0.25em] text-gold-primary/80 font-medium mb-1">
                            Email Address
                          </label>
                          <input
                            type="email"
                            id="modal-email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-white/[0.02] border-b border-white/10 focus:border-gold-primary px-3 py-3 text-sm font-light text-text-primary focus:outline-none transition-all duration-300 placeholder-white/20 hover:bg-white/[0.04]"
                            placeholder="alexander@vance.com"
                          />
                        </div>
                        <div className="flex flex-col">
                          <label htmlFor="modal-phone" className="text-[10px] uppercase tracking-[0.25em] text-gold-primary/80 font-medium mb-1">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="modal-phone"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full bg-white/[0.02] border-b border-white/10 focus:border-gold-primary px-3 py-3 text-sm font-light text-text-primary focus:outline-none transition-all duration-300 placeholder-white/20 hover:bg-white/[0.04]"
                            placeholder="+1 (555) 019-2834"
                          />
                        </div>
                      </div>

                      {/* Preferred Residence */}
                      <div className="flex flex-col relative">
                        <label htmlFor="modal-residence" className="text-[10px] uppercase tracking-[0.25em] text-gold-primary/80 font-medium mb-1">
                          Preferred Residence
                        </label>
                        <div className="relative">
                          <select
                            id="modal-residence"
                            value={formData.residence}
                            onChange={(e) => setFormData({ ...formData, residence: e.target.value })}
                            className="w-full bg-white/[0.02] border-b border-white/10 focus:border-gold-primary px-3 py-3 text-sm font-light text-text-primary focus:outline-none transition-all duration-300 cursor-pointer appearance-none rounded-none pr-8 hover:bg-white/[0.04]"
                          >
                            <option className="bg-[#121821] text-text-primary py-2" value="2 BHK Premium Suite">2 BHK Premium Suite</option>
                            <option className="bg-[#121821] text-text-primary py-2" value="3 BHK Luxury Residence">3 BHK Luxury Residence</option>
                            <option className="bg-[#121821] text-text-primary py-2" value="3 BHK Grande Suite">3 BHK Grande Suite</option>
                            <option className="bg-[#121821] text-text-primary py-2" value="4 BHK Signature Residence">4 BHK Signature Residence</option>
                            <option className="bg-[#121821] text-text-primary py-2" value="4 BHK Presidential Duplex">4 BHK Presidential Duplex</option>
                            <option className="bg-[#121821] text-text-primary py-2" value="5 BHK Sky Mansion">5 BHK Sky Mansion</option>
                            <option className="bg-[#121821] text-text-primary py-2" value="Sky Penthouse (Bespoke)">Sky Penthouse (Bespoke)</option>
                            <option className="bg-[#121821] text-text-primary py-2" value="Signature Triplex">Signature Triplex</option>
                            <option className="bg-[#121821] text-text-primary py-2" value="General Tour Consultation">General Tour Consultation</option>
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gold-primary/70 w-4 h-4 stroke-[1.25]" />
                        </div>
                      </div>

                      {/* Message */}
                      <div className="flex flex-col">
                        <label htmlFor="modal-message" className="text-[10px] uppercase tracking-[0.25em] text-gold-primary/80 font-medium mb-1">
                          Special Requests
                        </label>
                        <textarea
                          id="modal-message"
                          rows={2}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-white/[0.02] border-b border-white/10 focus:border-gold-primary px-3 py-2.5 text-sm font-light text-text-primary focus:outline-none transition-all duration-300 resize-none placeholder-white/20 hover:bg-white/[0.04]"
                          placeholder="Preferred tour dates or architecture inquiries..."
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group/submit flex items-center justify-between w-full h-[52px] bg-gold-primary hover:bg-gold-light text-primary-bg text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-500 hover:shadow-[0_0_30px_rgba(200,169,107,0.3)] px-6 rounded-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                      >
                        <span>{isSubmitting ? "Sending Request..." : "Request Private Invitation"}</span>
                        {isSubmitting ? (
                          <span className="animate-spin rounded-full h-4 w-4 border-2 border-primary-bg border-t-transparent" />
                        ) : (
                          <Send className="w-3.5 h-3.5 transition-transform duration-300 group-hover/submit:translate-x-1" />
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="modal-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center justify-center text-center py-6"
                  >
                    <CheckCircle className="w-16 h-16 text-gold-primary mb-6 stroke-[1]" />
                    <h4 className="font-playfair text-2xl font-light text-text-primary mb-3 tracking-wide">
                      Invitation Requested
                    </h4>
                    <p className="text-text-secondary text-sm font-light leading-relaxed max-w-sm mb-8">
                      An AVANTÉ Residences relationship manager has received your request. We will contact you shortly to finalize your scheduled viewing.
                    </p>
                    <button 
                      onClick={onClose}
                      className="px-8 py-3.5 border border-gold-primary text-gold-primary hover:bg-gold-primary/10 transition-all duration-300 text-[11px] font-semibold tracking-[0.2em] uppercase rounded-none cursor-pointer"
                    >
                      Close Window
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TourModal;
