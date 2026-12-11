"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const HERO_BACKGROUNDS = [
  {
    src: "/images/awards/award-news18-stage.jpg",
    alt: "Ashma India Founder Receiving News18 Bangla Leadership Conclave 2026 Award",
    position: "object-[center_22%]",
  },
  {
    src: "/images/awards/award-bhaichung-bhutia.jpg",
    alt: "Ashma India Founder with Bhaichung Bhutia and CII Leadership Team",
    position: "object-[center_20%]",
  },
  {
    src: "/images/awards/award-arohan-excellence.jpg",
    alt: "Ashma India Founder Receiving Arohan Entrepreneurial Excellence Award",
    position: "object-[center_20%]",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [preloadNext, setPreloadNext] = useState(false);

  useEffect(() => {
    const preloadTimer = setTimeout(() => {
      setPreloadNext(true);
    }, 1500);
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
    }, 6000);
    return () => {
      clearTimeout(preloadTimer);
      clearInterval(timer);
    };
  }, []);

  return (
    <section className="relative w-full min-h-screen pt-24 pb-16 overflow-hidden bg-[#FFFAF7] flex items-center border-b border-[#DBD7D4]">
      {/* Full-Screen Crystal Clear Award Photographs */}
      <div className="absolute inset-0 z-0">
        {HERO_BACKGROUNDS.map((bg, idx) => {
          // Defer rendering hidden background slides until after initial LCP paint
          if (!preloadNext && idx > 0) return null;
          return (
            <div
              key={bg.src}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={bg.src}
                alt={bg.alt}
                fill
                priority={idx === 0}
                fetchPriority={idx === 0 ? "high" : "low"}
                loading="eager"
                className={`object-cover ${bg.position}`}
                sizes="100vw"
              />
            </div>
          );
        })}
        {/* Subtle left-side color shade (zero blur) to cleanly distinguish text from clear hero photos */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C1D42]/65 via-[#0C1D42]/30 to-transparent pointer-events-none" />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl text-left">
          {/* Display Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[66px] font-black uppercase text-white tracking-tight leading-[1.08] mb-6 [text-shadow:0_2px_12px_rgba(12,29,66,0.95),0_4px_24px_rgba(12,29,66,0.85)]">
            Pure Water.<br />
            <span className="text-[#60C6FF]">Smart Engineering.</span><br />
            <span className="text-[#FF7A24]">Trusted Living.</span>
          </h1>

          {/* Body copy */}
          <p className="text-base sm:text-lg md:text-xl text-white mb-10 max-w-2xl leading-relaxed font-semibold [text-shadow:0_2px_10px_rgba(12,29,66,0.98),0_2px_20px_rgba(12,29,66,0.9)]">
            Providing advanced water purification, commercial RO systems, industrial water treatment solutions, chimney services, and maintenance support across India.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href="/products"
              className="group inline-flex items-center justify-center px-8 py-4 bg-[#FF6300] hover:bg-[#E05500] text-white rounded-full font-bold uppercase tracking-wider text-xs md:text-sm transition-all duration-300 shadow-[0_6px_24px_rgba(255,99,0,0.45)] hover:shadow-[0_8px_28px_rgba(255,99,0,0.55)]"
            >
              <span className="flex items-center gap-2">
                Explore Products <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#FFFFFF] hover:bg-[#008CE2] text-[#0C1D42] hover:text-white rounded-full font-bold uppercase tracking-wider text-xs md:text-sm border-2 border-[#FFFFFF] hover:border-[#008CE2] transition-all duration-300 shadow-lg"
            >
              Request Service
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
