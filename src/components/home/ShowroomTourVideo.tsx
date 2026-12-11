"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Play, Volume2, RotateCcw, CheckCircle2, PhoneCall, MessageSquare } from "lucide-react";

const TOUR_HIGHLIGHTS = [
  "Domestic Copper, Alkaline & Mineral RO Series (VIAT, ALLY, STION, Mr. PURE)",
  "500 LPH Commercial RO Plants & Stainless Steel Water Coolers",
  "Heavy-Duty Iron Removal Plants for High-TDS & Iron-Rich Water",
  "Auto-Clean Touch & Motion Sensor Kitchen Chimneys (ECO, PEARL, SALVIA)",
  "Authorized Franchise & Dealership Opportunities Across India",
];

export default function ShowroomTourVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  // Preload lightweight MP4 metadata header once user scrolls near so click-to-play is instantaneous
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && videoRef.current && !videoRef.current.getAttribute("src")) {
          videoRef.current.setAttribute("src", "/videos/ashma-product-franchise-tour.mp4");
          videoRef.current.preload = "metadata";
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const warmStream = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (!vid.getAttribute("src")) {
      vid.setAttribute("src", "/videos/ashma-product-franchise-tour.mp4");
    }
    if (vid.preload !== "auto") {
      vid.preload = "auto";
    }
  };

  const handlePlayWithSound = () => {
    const vid = videoRef.current;
    if (!vid) return;

    if (!vid.getAttribute("src")) {
      vid.setAttribute("src", "/videos/ashma-product-franchise-tour.mp4");
    }
    vid.preload = "auto";
    vid.muted = false;
    vid.loop = false;
    if (hasEnded) {
      vid.currentTime = 0;
    }

    setHasStarted(true);
    setHasEnded(false);

    vid.play().catch(() => {});
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={warmStream}
      className="rounded-3xl bg-[#FFFFFF] border border-[#DBD7D4] p-6 sm:p-8 lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
    >
      {/* Left: Widescreen Landscape Video Player With Sound (Does NOT autoplay or loop endlessly) */}
      <div className="lg:col-span-7 w-full">
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#0C1D42] border-2 border-[#DBD7D4] hover:border-[#008CE2] transition-colors shadow-md">
          <video
            ref={videoRef}
            poster="/images/awards/award-news18-stage.jpg"
            controls={hasStarted}
            playsInline
            preload="none"
            onEnded={() => setHasEnded(true)}
            className="w-full h-full object-contain"
          />

          {/* Initial Click-to-Play Overlay (Visible before user clicks or after video finishes) */}
          {(!hasStarted || hasEnded) && (
            <button
              type="button"
              onClick={handlePlayWithSound}
              aria-label="Play Ashma Showroom and Franchise Walkthrough Video with Sound"
              className="absolute inset-0 z-10 w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0C1D42]/45 hover:bg-[#0C1D42]/30 transition-colors cursor-pointer group"
            >
              <div className="w-18 h-18 rounded-full bg-[#FF6300] group-hover:bg-[#E05500] text-white flex items-center justify-center shadow-[0_8px_30px_rgba(255,99,0,0.55)] group-hover:scale-110 transition-transform duration-300 mb-4">
                {hasEnded ? (
                  <RotateCcw className="w-8 h-8" />
                ) : (
                  <Play className="w-8 h-8 fill-white ml-1" />
                )}
              </div>

              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFFFF] text-[#0C1D42] text-xs font-black uppercase tracking-wider shadow-lg">
                <Volume2 className="w-4 h-4 text-[#008CE2]" />
                {hasEnded ? "Watch Tour Again" : "Click to Play Landscape Video With Sound"}
              </span>

              <span className="mt-3 text-[11px] font-bold uppercase tracking-widest text-white [text-shadow:0_2px_8px_rgba(12,29,66,0.9)]">
                Showroom &amp; Dealership Tour (HD Landscape)
              </span>
            </button>
          )}

          {/* Audio Indicator Pill before playback */}
          {!hasStarted && (
            <div className="absolute top-3 left-3 z-10 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 bg-[#FFFFFF]/95 border border-[#DBD7D4] text-[#008CE2] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                <Volume2 className="w-3 h-3" /> Audio Walkthrough
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Right: Tour Overview & Action Controls */}
      <div className="lg:col-span-5 flex flex-col justify-center">
        <div className="inline-flex items-center gap-2 self-start mb-4 px-3.5 py-1 rounded-full border border-[#008CE2]/30 bg-[#F0F7FF] text-[#008CE2] text-xs font-bold tracking-[0.2em] uppercase">
          <Volume2 className="w-3.5 h-3.5" />
          Interactive Guided Video
        </div>

        <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#1D1510] tracking-tight leading-tight mb-4">
          Explore Our Complete Lineup &amp;{" "}
          <span className="text-[#008CE2]">Franchise Opportunity</span>
        </h3>

        <p className="text-[#716B67] text-sm leading-relaxed mb-5">
          Click the widescreen video to watch an authentic guided tour of Ashma&apos;s domestic purifiers, 500 LPH commercial RO systems, iron removal plants, auto-clean chimneys, and franchise program with full sound.
        </p>

        <ul className="space-y-2 mb-7">
          {TOUR_HIGHLIGHTS.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-[#1D1510]">
              <CheckCircle2 className="w-4 h-4 text-[#FF6300] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-3">
          {!hasStarted || hasEnded ? (
            <button
              type="button"
              onClick={handlePlayWithSound}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#008CE2] hover:bg-[#0070B8] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-[0_4px_16px_rgba(0,140,226,0.3)] cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>{hasEnded ? "Replay With Sound" : "Play With Sound"}</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F0F7FF] border border-[#BAE6FD] text-[#008CE2] text-xs font-bold uppercase tracking-wider">
              <Volume2 className="w-4 h-4 animate-pulse" />
              Playing With Sound
            </span>
          )}

          <a
            href="https://wa.me/917001934185?text=Hello%20Ashma%20India,%20I%20watched%20the%20product%20and%20franchise%20tour%20video%20and%20would%20like%20to%20know%20more."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Franchise Enquiry</span>
          </a>

          <Link
            href="tel:+918101663132"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border-2 border-[#1D1510] hover:bg-[#1D1510] hover:text-white text-[#1D1510] text-xs font-bold uppercase tracking-wider transition-all"
          >
            <PhoneCall className="w-4 h-4 text-[#FF6300]" />
            <span>+91 8101663132</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
