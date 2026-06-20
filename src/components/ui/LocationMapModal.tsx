"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Car, 
  Navigation, 
  Building2, 
  ArrowLeft, 
  Locate, 
  AlertCircle, 
  ExternalLink
} from "lucide-react";

interface LocationMapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Landmark {
  id: string;
  name: string;
  type: string;
  time: string;
  x: number; // SVG X coordinate
  y: number; // SVG Y coordinate
  desc: string;
}

interface StartPoint {
  id: string;
  name: string;
  x: number;
  y: number;
  lat: number;
  lng: number;
  pathSvg: string;
  distance: string;
  time: string;
  desc: string;
  steps: string[];
}

const startPoints: StartPoint[] = [
  {
    id: "sp-1",
    name: "SP Ring Road (West)",
    x: 100,
    y: 250,
    lat: 23.0388,
    lng: 72.4746,
    pathSvg: "M 100 250 L 260 250",
    distance: "2.1 km",
    time: "4 Mins",
    desc: "Direct eastern approach on Sindhu Bhavan Road.",
    steps: [
      "Join Sindhu Bhavan Road (SBR) heading East from SP Ring Road intersection.",
      "Pass Shalby Hospital crossing.",
      "Continue straight for 1.2 km.",
      "Arrive at Avanté Residences on your right."
    ]
  },
  {
    id: "sp-2",
    name: "SP Ring Road (South)",
    x: 100,
    y: 420,
    lat: 23.0180,
    lng: 72.4715,
    pathSvg: "M 100 420 L 100 250 L 260 250",
    distance: "3.8 km",
    time: "7 Mins",
    desc: "Approach from South Bopal via SP Ring Road and SBR.",
    steps: [
      "Drive North on Sardar Patel Ring Road towards SBR.",
      "Turn East onto Sindhu Bhavan Road (SBR) at the crossing.",
      "Pass the lifestyle showrooms and commercial blocks.",
      "Arrive at Avanté Residences on your right."
    ]
  },
  {
    id: "sp-3",
    name: "SP Ring Road (North)",
    x: 100,
    y: 30,
    lat: 23.0600,
    lng: 72.4820,
    pathSvg: "M 100 30 L 100 250 L 260 250",
    distance: "5.0 km",
    time: "9 Mins",
    desc: "Approach from Science City via SP Ring Road and SBR.",
    steps: [
      "Drive South on SP Ring Road from Science City circle.",
      "At the SBR intersection, turn East onto Sindhu Bhavan Road.",
      "Drive 1.6 km past retail arcades.",
      "Arrive at Avanté Residences on your right."
    ]
  },
  {
    id: "sp-4",
    name: "SG Highway (North)",
    x: 450,
    y: 30,
    lat: 23.0650,
    lng: 72.5320,
    pathSvg: "M 450 30 L 450 250 L 260 250",
    distance: "8.2 km",
    time: "12 Mins",
    desc: "Approach from Gota/Sola via SG Highway and SBR.",
    steps: [
      "Head South on SG Highway past Gota flyover.",
      "Turn West onto Sindhu Bhavan Road (SBR) at Pakwan intersection.",
      "Drive West past upscale corporate hubs and cafes.",
      "Arrive at Avanté Residences on your left."
    ]
  },
  {
    id: "sp-5",
    name: "SG Highway (South)",
    x: 450,
    y: 420,
    lat: 23.0150,
    lng: 72.5050,
    pathSvg: "M 450 420 L 450 250 L 260 250",
    distance: "4.5 km",
    time: "7 Mins",
    desc: "Approach from ISCON/Sarkhej via SG Highway and SBR.",
    steps: [
      "Head North on SG Highway past ISCON cross roads.",
      "Turn West onto Sindhu Bhavan Road (SBR) at the Pakwan crossing.",
      "Drive West along the luxury retail high-street.",
      "Arrive at Avanté Residences on your left."
    ]
  },
  {
    id: "sp-6",
    name: "Ahmedabad Airport (AMD)",
    x: 620,
    y: 70,
    lat: 23.0753,
    lng: 72.6288,
    pathSvg: "M 620 70 L 520 110 L 450 150 L 450 250 L 260 250",
    distance: "18.5 km",
    time: "28 Mins",
    desc: "Express route from SVPI Airport via Riverfront and SBR.",
    steps: [
      "Exit SVPI Airport and take Airport Road towards Riverfront.",
      "Connect onto SG Highway heading South.",
      "Pass Palladium Mall (on your left).",
      "Turn West onto Sindhu Bhavan Road (SBR) at Pakwan junction.",
      "Arrive at Avanté Residences on your left."
    ]
  }
];

export const LocationMapModal: React.FC<LocationMapModalProps> = ({ isOpen, onClose }) => {
  const [activeLandmark, setActiveLandmark] = useState<Landmark | null>(null);
  
  // Directions states
  const [isRoutingActive, setIsRoutingActive] = useState(false);
  const [selectedStartPoint, setSelectedStartPoint] = useState<StartPoint>(startPoints[4]); // default to SG Highway (South)
  const [geoState, setGeoState] = useState<'idle' | 'locating' | 'success' | 'error'>('idle');
  const [geoDetail, setGeoDetail] = useState<string>("");
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);

  // Map representation toggle (Schematic vector vs real road map)
  const [mapType, setMapType] = useState<'schematic' | 'real'>('real');
  const [iframeLoaded, setIframeLoaded] = useState(false);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  // Reset routing on modal close
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (!isOpen) {
      setIsRoutingActive(false);
      setGeoState('idle');
      setGeoDetail("");
      setUserCoords(null);
      setActiveLandmark(null);
      setMapType('real');
    }
  }

  // Real Road map query coordinates & embed URL
  const startLat = (geoState === 'success' && userCoords) ? userCoords.lat : selectedStartPoint.lat;
  const startLng = (geoState === 'success' && userCoords) ? userCoords.lng : selectedStartPoint.lng;
  const embedUrl = `https://maps.google.com/maps?saddr=${startLat},${startLng}&daddr=23.039603,72.502905&output=embed&t=m&z=14`;

  // Reset iframe loading animation on route or coordinate changes
  const [prevEmbedUrl, setPrevEmbedUrl] = useState(embedUrl);
  const [prevIsRoutingActive, setPrevIsRoutingActive] = useState(isRoutingActive);
  const [prevMapType, setPrevMapType] = useState(mapType);

  if (embedUrl !== prevEmbedUrl || isRoutingActive !== prevIsRoutingActive || mapType !== prevMapType) {
    setPrevEmbedUrl(embedUrl);
    setPrevIsRoutingActive(isRoutingActive);
    setPrevMapType(mapType);
    setIframeLoaded(false);
  }

  const handleFindRoute = () => {
    if (!navigator.geolocation) {
      setGeoState('error');
      setGeoDetail("GPS not supported.");
      setIsRoutingActive(true);
      return;
    }

    setGeoState('locating');
    setGeoDetail("Detecting position...");
    setIsRoutingActive(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserCoords({ lat: latitude, lng: longitude });
        setGeoState('success');

        // Project coordinate: Avanté Residences is roughly (23.039603, 72.502905)
        const projectLat = 23.039603;
        const projectLng = 72.502905;

        // Haversine distance
        const R = 6371; // km
        const dLat = (latitude - projectLat) * Math.PI / 180;
        const dLng = (longitude - projectLng) * Math.PI / 180;
        const a = 
          Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(projectLat * Math.PI / 180) * Math.cos(latitude * Math.PI / 180) * 
          Math.sin(dLng/2) * Math.sin(dLng/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        const dist = R * c;

        if (dist > 50) {
          // Outside Ahmedabad - show route from Airport
          setSelectedStartPoint(startPoints[5]); // Airport
          setGeoDetail(`Outside Ahmedabad (~${Math.round(dist)}km). Routed from Airport.`);
        } else {
          // Within Ahmedabad - find closest starting point based on bearing
          const diffLat = latitude - projectLat;
          const diffLng = longitude - projectLng;
          const angle = Math.atan2(diffLat, diffLng) * (180 / Math.PI); // -180 to 180

          let matchedPoint = startPoints[4]; // default to SG Highway South
          
          if (angle >= -45 && angle < 45) {
            matchedPoint = diffLat > 0 ? startPoints[3] : startPoints[4]; // SG Highway North or South
          } else if (angle >= 45 && angle < 135) {
            matchedPoint = diffLng > 0 ? startPoints[3] : startPoints[2]; // SG Highway North or SP Ring Road North
          } else if (angle >= 135 || angle < -135) {
            matchedPoint = startPoints[0]; // SP Ring Road West
          } else {
            matchedPoint = diffLng > 0 ? startPoints[4] : startPoints[1]; // SG Highway South or SP Ring Road South
          }

          setSelectedStartPoint(matchedPoint);
          setGeoDetail(`Detected nearby (~${dist.toFixed(1)}km to site).`);
        }
      },
      (error) => {
        console.warn("Geolocation warning:", error.code, error.message);
        setGeoState('error');
        setGeoDetail("Location denied. Select point manually.");
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
    );
  };

  const landmarks: Landmark[] = [
    {
      id: "lm-1",
      name: "SBR High-Street Retail & Dining",
      type: "lifestyle",
      time: "0 Mins (Doorstep)",
      x: 340,
      y: 220,
      desc: "Ahmedabad's most premium retail strip featuring gourmet restaurants, luxury cafes, and high-end boutiques."
    },
    {
      id: "lm-2",
      name: "SG Highway Intersection",
      type: "connectivity",
      time: "2 Mins Drive",
      x: 450,
      y: 250,
      desc: "Instant access to the primary commercial arterial corridor of Ahmedabad, connecting north and south hubs."
    },
    {
      id: "lm-3",
      name: "Rajpath Club",
      type: "lifestyle",
      time: "3 Mins Drive",
      x: 450,
      y: 150,
      desc: "One of the city's most prestigious social and recreational landmarks with elite sports facilities and dining."
    },
    {
      id: "lm-4",
      name: "Shalby Multi-specialty Hospital",
      type: "medical",
      time: "5 Mins Drive",
      x: 180,
      y: 350,
      desc: "World-class tertiary care medical facility located close by for absolute peace of mind."
    },
    {
      id: "lm-5",
      name: "Palladium Mall",
      type: "lifestyle",
      time: "8 Mins Drive",
      x: 520,
      y: 110,
      desc: "Ahmedabad's premier luxury shopping destination housing elite international fashion houses and cinema halls."
    },
    {
      id: "lm-6",
      name: "SP Ring Road Connection",
      type: "connectivity",
      time: "5 Mins Drive",
      x: 100,
      y: 250,
      desc: "Seamless outer ring connectivity bypass to reach expressways and industrial corridors in minutes."
    },
    {
      id: "lm-7",
      name: "Sardar Vallabhbhai Patel International Airport",
      type: "connectivity",
      time: "30 Mins Drive",
      x: 620,
      y: 70,
      desc: "Direct expressway routes provide quick transit to the international airport terminal."
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 select-none">
          {/* Glassmorphic Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary-bg/90 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: "spring", duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[920px] h-[85dvh] md:h-[530px] bg-secondary-bg border border-border-gold/20 rounded-none shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] flex flex-col md:flex-row overflow-hidden z-10"
          >
            {/* Left Column: Interactive Vector Schematic Map OR Real Map */}
            <div className="flex-grow h-[45%] md:h-full bg-[#080B0F] relative border-b md:border-b-0 md:border-r border-border-gold/15">
              {/* Grid Lines Pattern (Schematic only) */}
              {(!isRoutingActive || mapType === 'schematic') && (
                <div 
                  className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                  style={{
                    backgroundImage: "radial-gradient(#C8A96B 1px, transparent 1px)",
                    backgroundSize: "24px 24px"
                  }}
                />
              )}

              {/* Map Title Tag */}
              <div className="absolute top-4 left-5 z-20 pointer-events-none">
                <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-gold-primary block mb-1">
                  Interactive Map View
                </span>
                <h4 className="font-playfair text-lg font-light text-white tracking-wider">
                  {isRoutingActive && mapType === 'real' ? "Real-world GPS Route" : "SBR Connectivity Hub"}
                </h4>
              </div>

              {/* Map Type Toggle (Only in routing mode) */}
              {isRoutingActive && (
                <div className="absolute top-4 right-5 z-30 flex gap-1 bg-[#080B0F]/90 border border-border-gold/20 p-1">
                  <button
                    onClick={() => setMapType('real')}
                    className={`px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                      mapType === 'real' 
                        ? 'bg-gold-primary text-primary-bg' 
                        : 'text-text-secondary hover:text-white'
                    }`}
                  >
                    Road Map
                  </button>
                  <button
                    onClick={() => setMapType('schematic')}
                    className={`px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                      mapType === 'schematic' 
                        ? 'bg-gold-primary text-primary-bg' 
                        : 'text-text-secondary hover:text-white'
                    }`}
                  >
                    Schematic Map
                  </button>
                </div>
              )}

              {/* Map View Frame */}
              <div className="w-full h-full flex items-center justify-center relative">
                {isRoutingActive && mapType === 'real' ? (
                  // REAL ROAD ROUTE MAP (embedded iframe directions)
                  <div className="w-full h-full relative bg-[#080B0F]">
                    {!iframeLoaded && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#080B0F] z-20 text-text-secondary text-xs">
                        <div className="w-6 h-6 border-2 border-gold-primary border-t-transparent rounded-full animate-spin" />
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-gold-primary/80">Calculating Road Route...</span>
                      </div>
                    )}
                    <iframe
                      src={embedUrl}
                      className="w-full h-full border-0 relative z-10 opacity-90 filter invert-[90%] hue-rotate-[180deg] brightness-[95%] contrast-[105%]"
                      allowFullScreen
                      loading="lazy"
                      onLoad={() => setIframeLoaded(true)}
                      title="Real Directions Map"
                    />
                  </div>
                ) : (
                  // VECTOR SCHEMATIC MAP (Original layout)
                  <svg
                    viewBox="0 0 700 450"
                    className="w-full h-full max-h-[400px] select-none text-white/40"
                    style={{ strokeLinecap: "round" }}
                  >
                    <defs>
                      {/* Glowing golden filter */}
                      <filter id="gold-glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="6" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                      {/* Glowing road filter */}
                      <filter id="road-glow" x="-10%" y="-10%" width="120%" height="120%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Base Roads / Connections */}
                    {/* SP Ring Road (Vertical Left) */}
                    <line x1="100" y1="30" x2="100" y2="420" stroke="#1C2430" strokeWidth="6" />
                    <line x1="100" y1="30" x2="100" y2="420" stroke="#2C3A4E" strokeWidth="2" strokeDasharray="6 4" />

                    {/* SG Highway (Vertical Right) */}
                    <line x1="450" y1="30" x2="450" y2="420" stroke="#1C2430" strokeWidth="8" />
                    <line x1="450" y1="30" x2="450" y2="420" stroke="#374A65" strokeWidth="2" strokeDasharray="8 6" />

                    {/* SBR (Sindhu Bhavan Road - Main Horizontal Corridor) */}
                    <motion.line
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, delay: 0.3 }}
                      x1="60"
                      y1="250"
                      x2="640"
                      y2="250"
                      stroke="rgba(200, 169, 107, 0.25)"
                      strokeWidth="10"
                      filter="url(#road-glow)"
                    />
                    <line x1="60" y1="250" x2="640" y2="250" stroke="#C8A96B" strokeWidth="3" />
                    <line x1="60" y1="250" x2="640" y2="250" stroke="#080B0F" strokeWidth="1" strokeDasharray="5 5" />

                    {/* Connecting Road diagonals */}
                    <line x1="450" y1="150" x2="520" y2="110" stroke="#161F2E" strokeWidth="4" />
                    <line x1="520" y1="110" x2="620" y2="70" stroke="#1C2430" strokeWidth="4" strokeDasharray="3 3" />

                    {/* Labels on Map Roads */}
                    <text x="75" y="390" fill="#4B5E78" fontSize="8" fontWeight="bold" letterSpacing="0.1em" transform="rotate(-90 75 390)">SP RING ROAD</text>
                    <text x="465" y="390" fill="#4B5E78" fontSize="8" fontWeight="bold" letterSpacing="0.1em" transform="rotate(-90 465 390)">SG HIGHWAY</text>
                    <text x="500" y="242" fill="#C8A96B" fontSize="9" fontWeight="bold" letterSpacing="0.1em">SINDHU BHAVAN ROAD (SBR)</text>

                    {/* Connecting lines from Project to landmarks (only if routing is inactive) */}
                    {!isRoutingActive && activeLandmark && (
                      <motion.line
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        key={activeLandmark.id}
                        x1="260"
                        y1="250"
                        x2={activeLandmark.x}
                        y2={activeLandmark.y}
                        stroke="#C8A96B"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                        className="opacity-70"
                      />
                    )}

                    {/* Active routing path (if schematic map selected during active routing) */}
                    {isRoutingActive && selectedStartPoint && (
                      <>
                        {/* Glow underlay path */}
                        <motion.path
                          key={`glow-${selectedStartPoint.id}`}
                          d={selectedStartPoint.pathSvg}
                          stroke="#C8A96B"
                          strokeWidth="7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                          opacity="0.35"
                          filter="url(#gold-glow)"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.5, ease: "easeInOut" }}
                        />
                        {/* Main gold line */}
                        <motion.path
                          key={`line-${selectedStartPoint.id}`}
                          d={selectedStartPoint.pathSvg}
                          stroke="#C8A96B"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.5, ease: "easeInOut" }}
                        />
                        {/* Dotted overlay moving dot flow */}
                        <motion.path
                          key={`dots-${selectedStartPoint.id}`}
                          d={selectedStartPoint.pathSvg}
                          stroke="#FFFFFF"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                          strokeDasharray="6 6"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.5, ease: "easeInOut" }}
                          className="opacity-80"
                        />
                      </>
                    )}

                    {/* PROJECT BEACON: AVANTÉ RESIDENCES */}
                    <g transform="translate(260, 250)">
                      {/* Ring pulsing waves */}
                      <circle r="22" fill="none" stroke="#C8A96B" strokeWidth="1" opacity="0.3" className="animate-ping" style={{ transformOrigin: "0 0", animationDuration: "2s" }} />
                      <circle r="12" fill="none" stroke="#C8A96B" strokeWidth="1.5" opacity="0.5" className="animate-ping" style={{ transformOrigin: "0 0", animationDuration: "1.5s" }} />
                      {/* Solid core */}
                      <circle r="7" fill="#C8A96B" filter="url(#gold-glow)" />
                      {/* Label */}
                      <rect x="-65" y="-36" width="130" height="20" fill="#0B0F14" stroke="#C8A96B" strokeWidth="1" rx="2" />
                      <text x="0" y="-23" fill="#FFFFFF" fontSize="8" fontWeight="bold" letterSpacing="0.05em" textAnchor="middle">AVANTÉ RESIDENCES</text>
                    </g>

                    {/* Pulsing GPS location marker on map */}
                    {isRoutingActive && selectedStartPoint && (
                      <g transform={`translate(${selectedStartPoint.x}, ${selectedStartPoint.y})`}>
                        {/* Glow rings */}
                        <circle r="16" fill="none" stroke="#3B82F6" strokeWidth="1.2" opacity="0.4" className="animate-ping" style={{ transformOrigin: "0 0", animationDuration: "2.5s" }} />
                        <circle r="9" fill="none" stroke="#3B82F6" strokeWidth="1.5" opacity="0.6" className="animate-ping" style={{ transformOrigin: "0 0", animationDuration: "1.8s" }} />
                        {/* Outer ring */}
                        <circle r="7" fill="none" stroke="#C8A96B" strokeWidth="1.2" />
                        {/* Blue core */}
                        <circle r="4" fill="#3B82F6" />
                        {/* Tag */}
                        <rect x="-35" y="-28" width="70" height="15" fill="#0B0F14" stroke="#3B82F6" strokeWidth="0.8" rx="1.5" />
                        <text x="0" y="-18" fill="#FFFFFF" fontSize="6.5" fontWeight="bold" letterSpacing="0.05em" textAnchor="middle">YOUR LOCATION</text>
                      </g>
                    )}

                    {/* Landmark Pins (only interactive if routing is inactive) */}
                    {!isRoutingActive && landmarks.map((lm) => {
                      const isSelected = activeLandmark?.id === lm.id;
                      return (
                        <g
                          key={lm.id}
                          transform={`translate(${lm.x}, ${lm.y})`}
                          className="cursor-pointer group"
                          onClick={() => setActiveLandmark(lm)}
                        >
                          {/* Interactive trigger zone */}
                          <circle r="18" fill="transparent" />
                          {/* Hover outline */}
                          <circle
                            r="9"
                            fill="none"
                            stroke="#C8A96B"
                            strokeWidth="1.5"
                            className={`transition-all duration-300 ${isSelected ? "scale-125 opacity-100" : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-40"}`}
                          />
                          {/* Core Pin */}
                          <circle
                            r="5"
                            className={`transition-all duration-300 ${isSelected ? "fill-gold-primary" : "fill-[#4B5E78] group-hover:fill-gold-primary"}`}
                          />
                          {/* Tiny pulsing dot when selected */}
                          {isSelected && (
                            <circle r="9" fill="none" stroke="#C8A96B" strokeWidth="1" className="animate-ping" />
                          )}
                          {/* Tiny Label text */}
                          <text
                            x="0"
                            y="18"
                            fill={isSelected ? "#C8A96B" : "#B8BDC7"}
                            fontSize="7"
                            fontWeight={isSelected ? "bold" : "normal"}
                            textAnchor="middle"
                            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none select-none bg-black/80"
                          >
                            {lm.name.split(" ")[0]}.. ({lm.time.split(" ")[0]}m)
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                )}
              </div>
            </div>

            {/* Right Column: Information & Travel Times */}
            <div className="w-full md:w-[310px] p-5 md:p-6 flex flex-col justify-between overflow-y-auto bg-secondary-bg border-l border-border-gold/15">
              {!isRoutingActive ? (
                // LANDMARK PROFILE MODE (Original View)
                <div className="flex flex-col h-full justify-between">
                  <div>
                    {/* Header Close */}
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-primary">
                        Location Profile
                      </span>
                      <button
                        onClick={onClose}
                        className="p-1 text-text-secondary hover:text-white hover:bg-white/5 transition-all duration-300 rounded-none cursor-pointer"
                        aria-label="Close Map"
                      >
                        <X className="w-5 h-5 stroke-[1.5]" />
                      </button>
                    </div>

                    {/* Primary Destination Description */}
                    <div className="mb-5">
                      <h3 className="font-playfair text-xl font-light text-text-primary mb-2">
                        Sindhu Bhavan Road
                      </h3>
                      <p className="text-[11px] text-text-secondary font-light leading-relaxed">
                        Widely recognized as Ahmedabad&apos;s ultra-premium stretch, SBR merges high-growth corporate headquarters with upscale residential enclaves, fine-dining concepts, and high-fashion retail.
                      </p>
                    </div>

                    {/* Travel Ledger Checklist */}
                    <div className="space-y-3">
                      <h5 className="text-[9px] uppercase tracking-[0.2em] font-semibold text-text-secondary/50">
                        Proximity & Drive-Times
                      </h5>
                      <div className="space-y-2 max-h-[170px] overflow-y-auto pr-2 scrollbar-thin">
                        {landmarks.map((lm) => {
                          const isSelected = activeLandmark?.id === lm.id;
                          return (
                            <div
                              key={lm.id}
                              onClick={() => setActiveLandmark(lm)}
                              className={`p-2.5 border transition-all duration-300 cursor-pointer flex items-center justify-between ${
                                isSelected 
                                  ? "bg-gold-primary/5 border-gold-primary" 
                                  : "bg-white/[0.02] border-white/5 hover:bg-white/[0.04]"
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className={`p-1 shrink-0 ${isSelected ? "text-gold-primary" : "text-[#4B5E78]"}`}>
                                  <Building2 className="w-3.5 h-3.5 stroke-[1.5]" />
                                </span>
                                <div className="flex flex-col min-w-0">
                                  <span className={`text-[10.5px] font-medium truncate ${isSelected ? "text-white" : "text-text-secondary"}`}>
                                    {lm.name}
                                  </span>
                                  {isSelected && (
                                    <span className="text-[8.5px] text-text-secondary/80 font-light mt-0.5 leading-normal">
                                      {lm.desc}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-1 shrink-0 pl-1.5">
                                <Car className={`w-3 h-3 ${isSelected ? "text-gold-primary" : "text-text-secondary/40"}`} />
                                <span className={`text-[9.5px] font-semibold tracking-wider ${isSelected ? "text-gold-primary" : "text-text-secondary"}`}>
                                  {lm.time.split(" ")[0]} Min
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Action: Trigger Routing */}
                  <div className="pt-4 border-t border-white/10 mt-4">
                    <button
                      onClick={handleFindRoute}
                      className="w-full h-[40px] bg-gold-primary hover:bg-gold-light text-primary-bg font-semibold text-[10px] uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 rounded-none cursor-pointer"
                    >
                      <Navigation className="w-3.5 h-3.5 fill-current" />
                      Find My Route
                    </button>
                  </div>
                </div>
              ) : (
                // IN-APP DIRECTIONS MODE (Dynamic Route Directions)
                <div className="flex flex-col h-full justify-between">
                  <div>
                    {/* Header Back/Close */}
                    <div className="flex items-center justify-between mb-4">
                      <button
                        onClick={() => {
                          setIsRoutingActive(false);
                          setGeoState('idle');
                          setGeoDetail("");
                          setUserCoords(null);
                        }}
                        className="flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.15em] text-gold-primary hover:text-gold-light transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> Back to Profile
                      </button>
                      <button
                        onClick={onClose}
                        className="p-1 text-text-secondary hover:text-white hover:bg-white/5 transition-all duration-300 rounded-none cursor-pointer"
                        aria-label="Close Map"
                      >
                        <X className="w-5 h-5 stroke-[1.5]" />
                      </button>
                    </div>

                    {/* Route Approach Dropdown Selector */}
                    <div className="mb-4 bg-white/[0.02] border border-white/5 p-3">
                      <div className="flex gap-2">
                        <div className="flex-grow">
                          <label className="text-[8.5px] uppercase tracking-[0.15em] font-semibold text-text-secondary/50 block mb-1">
                            Choose Approach
                          </label>
                          <select
                            value={selectedStartPoint.id}
                            onChange={(e) => {
                              const pt = startPoints.find((p) => p.id === e.target.value);
                              if (pt) {
                                setSelectedStartPoint(pt);
                                setGeoState('idle');
                                setGeoDetail("");
                              }
                            }}
                            className="w-full bg-[#080B0F] border border-border-gold/20 text-white text-[11px] py-1.5 px-2 focus:outline-none focus:border-gold-primary rounded-none cursor-pointer"
                          >
                            {startPoints.map((pt) => (
                              <option key={pt.id} value={pt.id} className="bg-[#0B0F14] text-white">
                                {pt.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="flex items-end">
                          <button
                            onClick={handleFindRoute}
                            disabled={geoState === 'locating'}
                            className="h-[30px] px-2.5 bg-gold-primary/10 border border-gold-primary/20 hover:bg-gold-primary/20 text-gold-primary transition-all duration-300 flex items-center justify-center rounded-none cursor-pointer"
                            title="Locate Me via GPS"
                          >
                            <Locate className={`w-3.5 h-3.5 ${geoState === 'locating' ? 'animate-pulse' : ''}`} />
                          </button>
                        </div>
                      </div>

                      {/* GPS Notification Strip */}
                      {geoDetail && (
                        <div className="mt-2.5 flex items-start gap-1.5 text-[9px] leading-relaxed text-gold-primary/80 border-t border-white/5 pt-2">
                          <AlertCircle className="w-3 h-3 mt-0.5 shrink-0" />
                          <span>{geoDetail}</span>
                        </div>
                      )}
                    </div>

                    {/* Path Metadata Card */}
                    <div className="p-3 bg-gold-primary/5 border border-gold-primary/15 mb-4 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-white">
                          Target Route
                        </div>
                        <div className="text-[9px] text-text-secondary/70 mt-0.5 max-w-[170px] truncate">
                          {selectedStartPoint.desc}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[13px] font-bold text-gold-primary tracking-wide">
                          {selectedStartPoint.time}
                        </div>
                        <div className="text-[9px] text-text-secondary font-medium mt-0.5">
                          {selectedStartPoint.distance}
                        </div>
                      </div>
                    </div>

                    {/* Step-by-Step Directions */}
                    <div className="space-y-2.5">
                      <h6 className="text-[8.5px] uppercase tracking-[0.2em] font-semibold text-text-secondary/50">
                        Turn-By-Turn Steps
                      </h6>
                      <div className="space-y-2 max-h-[120px] overflow-y-auto pr-2 scrollbar-thin">
                        {selectedStartPoint.steps.map((step, idx) => (
                          <div key={idx} className="flex gap-2.5 items-start">
                            <span className="w-3.5 h-3.5 shrink-0 bg-white/[0.05] border border-white/10 rounded-none flex items-center justify-center text-[8.5px] font-bold text-gold-primary">
                              {idx + 1}
                            </span>
                            <span className="text-[9.5px] text-text-secondary leading-relaxed font-light">
                              {step}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Action: Open Google Maps Fallback */}
                  <div className="pt-3 border-t border-white/10 mt-3 flex flex-col gap-2">
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=23.039603,72.502905`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-[36px] bg-[#0C121A] hover:bg-[#141C27] border border-white/10 text-white font-medium text-[9.5px] uppercase tracking-[0.15em] transition-all duration-300 flex items-center justify-center gap-1.5 rounded-none cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LocationMapModal;
