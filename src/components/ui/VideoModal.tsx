"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Pause, Volume2, VolumeX } from "lucide-react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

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

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Reset video source on open/close
  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.src = "/video.mp4";
      videoRef.current.muted = isMuted;
      videoRef.current.load();
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => {
          console.log("Auto-play blocked, waiting for click:", err);
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(false);
    }
  }, [isOpen]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Play failed:", err));
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 select-none">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container — Much smaller than the full screen Hero component */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ maxWidth: "960px", width: "100%", aspectRatio: "16/9" }}
            className="relative bg-black border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden z-10"
          >
            {/* Clickable video area for play/pause */}
            <div 
              className="relative w-full h-full cursor-pointer flex items-center justify-center bg-black group"
              onClick={togglePlay}
            >
              <video
                ref={videoRef}
                muted={isMuted}
                className="w-full h-full object-contain"
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />

              {/* Hover overlay play/pause icon feedback */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <div className="p-4 rounded-full bg-black/60 border border-white/10 text-gold-primary">
                  {isPlaying ? (
                    <Pause className="w-8 h-8 fill-current" />
                  ) : (
                    <Play className="w-8 h-8 fill-current translate-x-0.5" />
                  )}
                </div>
              </div>
            </div>

            {/* Always-Visible Close Button (Top Right of Modal Box) */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="absolute top-3 right-3 z-50 p-2 bg-black/60 hover:bg-gold-primary border border-white/10 text-white hover:text-primary-bg rounded-full transition-all duration-300 focus:outline-none cursor-pointer shadow-md"
              aria-label="Close video player"
            >
              <X className="w-4 h-4 stroke-[2]" />
            </button>

            {/* Always-Visible Mute Button (Bottom Right of Modal Box) */}
            <button
              onClick={toggleMute}
              className="absolute bottom-3 right-3 z-50 p-2 bg-black/60 hover:bg-gold-primary border border-white/10 text-white hover:text-primary-bg rounded-full transition-all duration-300 focus:outline-none cursor-pointer shadow-md"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 stroke-[2]" />
              ) : (
                <Volume2 className="w-4 h-4 stroke-[2]" />
              )}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default VideoModal;
