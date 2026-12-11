"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentBg = HERO_BACKGROUNDS[activeIndex];

  return (
    <section className="relative w-full min-h-screen pt-24 pb-16 overflow-hidden bg-[#102657] flex items-center border-b border-[#DBD7D4]">
      {/* Full-Screen Award Photograph Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentBg.src}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={currentBg.src}
              alt={currentBg.alt}
              fill
              priority
              className={`object-cover ${currentBg.position}`}
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Deep Water-Navy Blue Overlay Scrim (High Contrast, Zero Black) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C1D42]/90 via-[#102657]/70 to-[#0C1D42]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C1D42]/75 via-transparent to-[#0C1D42]/25" />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl text-left"
        >
          {/* Display Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[66px] font-black uppercase text-white tracking-tight leading-[1.08] mb-6 drop-shadow-sm">
            Pure Water.<br />
            <span className="text-[#60C6FF]">Smart Engineering.</span><br />
            <span className="text-[#FF7A24]">Trusted Living.</span>
          </h1>

          {/* Body copy */}
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed font-medium drop-shadow-sm">
            Providing advanced water purification, commercial RO systems, industrial water treatment solutions, chimney services, and maintenance support across India.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href="/products"
              className="group inline-flex items-center justify-center px-8 py-4 bg-[#FF6300] hover:bg-[#E05500] text-white rounded-full font-bold uppercase tracking-wider text-xs md:text-sm transition-all duration-300 shadow-[0_6px_24px_rgba(255,99,0,0.4)] hover:shadow-[0_8px_28px_rgba(255,99,0,0.5)]"
            >
              <span className="flex items-center gap-2">
                Explore Products <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/15 hover:bg-white text-white hover:text-[#0C1D42] backdrop-blur-md rounded-full font-bold uppercase tracking-wider text-xs md:text-sm border-2 border-white/80 transition-all duration-300 shadow-lg"
            >
              Request Service
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
