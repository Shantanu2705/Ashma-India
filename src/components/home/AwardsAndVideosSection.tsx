"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Play, Trophy, Volume2, VolumeX, X, ZoomIn, Sparkles } from "lucide-react";
import ShowroomTourVideo from "./ShowroomTourVideo";

const ENDLESS_VIDEOS = [
  {
    id: "news18-feature",
    title: "News18 Bangla Leadership Conclave 2026",
    subtitle: "Broadcast Feature — Eminent Leader in Water Treatment & Kitchen Chimneys",
    src: "/videos/news18-leadership-feature.mp4",
    poster: "/images/awards/award-news18-panel.jpg",
    badge: "TV Broadcast Feature",
    aspect: "aspect-video",
    featured: true,
  },
  {
    id: "news18-highlights",
    title: "Leadership Award Ceremony Reel",
    subtitle: "Directors Mr. Abhishek Paul & Mrs. Swagata Paul Bose Honoured on Stage",
    src: "/videos/news18-award-highlights.mp4",
    poster: "/images/awards/award-news18-celebrity.jpg",
    badge: "Stage Honour 2026",
    aspect: "aspect-[9/14]",
    featured: false,
  },
  {
    id: "launch-awards",
    title: "Product Unveiling & Partner Awards",
    subtitle: "Grand Launch of Ashma Next-Gen Purifiers, Chimneys & Dealer Felicitation",
    src: "/videos/ashma-launch-awards.mp4",
    poster: "/images/awards/award-stage-partner-1.jpg",
    badge: "Annual Gala",
    aspect: "aspect-[9/14]",
    featured: false,
  },
];

const AWARD_PHOTOS = [
  {
    src: "/images/awards/award-news18-trophy.jpg",
    title: "News18 Leadership Conclave 2026",
    subtitle: "Eminent Leader Trophy & Certificate",
    objectPos: "object-top",
  },
  {
    src: "/images/awards/award-news18-celebrity.jpg",
    title: "Stage Felicitation 2026",
    subtitle: "Honoured by Celebrity Guest on News18",
    objectPos: "object-top",
  },
  {
    src: "/images/awards/award-bhaichung-bhutia.jpg",
    title: "With Legend Bhaichung Bhutia",
    subtitle: "CII & Young Indians Leadership Meet",
    objectPos: "object-top",
  },
  {
    src: "/images/awards/award-celebrity-studio.jpg",
    title: "With Renowned Actress Debashree Roy",
    subtitle: "Special Guest Studio Interaction",
    objectPos: "object-top",
  },
  {
    src: "/images/awards/award-arohan-excellence.jpg",
    title: "Arohan Excellence Award",
    subtitle: "Rajiva Sinha Foundation Recognition",
    objectPos: "object-top",
  },
  {
    src: "/images/awards/award-prof-frsc.jpg",
    title: "Academic & Scientific Honour",
    subtitle: "With Prof. Dr. Mahendra Nath Roy (FRSC)",
    objectPos: "object-top",
  },
  {
    src: "/images/awards/award-news18-stage.jpg",
    title: "Leadership Conclave Stage",
    subtitle: "Grand Recognition Ceremony",
    objectPos: "object-center",
  },
  {
    src: "/images/awards/award-news18-panel.jpg",
    title: "North Bengal Leadership Panel",
    subtitle: "News18 Bangla Live Discussion",
    objectPos: "object-center",
  },
  {
    src: "/images/awards/trophy-news18-2026.jpg",
    title: "News18 Gold Star Trophy",
    subtitle: "2026 Leadership Conclave Winner",
    objectPos: "object-center",
  },
  {
    src: "/images/awards/certificate-news18-2026.jpg",
    title: "Official Citation Plaque",
    subtitle: "Water Treatment & Kitchen Chimney Leader",
    objectPos: "object-center",
  },
  {
    src: "/images/awards/trophy-cabinet-cii-lions.jpg",
    title: "CII & Lions Club Honours",
    subtitle: "Community & Industry Awards",
    objectPos: "object-center",
  },
  {
    src: "/images/awards/trophy-cabinet-cii-bar.jpg",
    title: "Distinguished Recognitions",
    subtitle: "CII, Ministerial & Bar Association Awards",
    objectPos: "object-center",
  },
];

function EndlessVideoCard({
  video,
}: {
  video: (typeof ENDLESS_VIDEOS)[number];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            if (videoRef.current) {
              videoRef.current.play().catch(() => {});
            }
          } else if (videoRef.current) {
            videoRef.current.pause();
          }
        });
      },
      { rootMargin: "150px 0px", threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldLoad && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [shouldLoad]);

  const toggleAudio = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <div
      ref={containerRef}
      className={`rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#DBD7D4] hover:border-[#008CE2] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between ${
        video.featured ? "lg:col-span-6" : "lg:col-span-3"
      }`}
    >
      <div className={`relative w-full ${video.aspect} bg-[#0C1D42] overflow-hidden`}>
        <video
          ref={videoRef}
          src={shouldLoad ? video.src : undefined}
          poster={video.poster}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload={shouldLoad ? "metadata" : "none"}
          className={video.featured ? "w-full h-full object-contain" : "w-full h-full object-cover"}
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 bg-[#FFFFFF]/95 backdrop-blur-sm border border-[#DBD7D4] text-[#1D1510] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#FF6300] animate-ping" />
            {video.badge}
          </span>
        </div>

        {/* Sound Toggle Button */}
        <button
          type="button"
          onClick={toggleAudio}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF]/95 hover:bg-[#008CE2] text-[#1D1510] hover:text-white border border-[#DBD7D4] text-[10px] font-bold uppercase tracking-wider shadow-md transition-colors cursor-pointer"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-[#FF6300]" />
              <span>Sound Off</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5" />
              <span>Playing Audio</span>
            </>
          )}
        </button>
      </div>

      <div className="p-5 bg-[#FFFFFF] border-t border-[#DBD7D4]">
        <div className="flex items-center justify-between gap-2 mb-1">
          <h3 className="text-base font-black uppercase tracking-tight text-[#1D1510] line-clamp-1">
            {video.title}
          </h3>
          <Play className="w-4 h-4 text-[#008CE2] shrink-0" />
        </div>
        <p className="text-xs text-[#716B67] line-clamp-2 leading-relaxed">
          {video.subtitle}
        </p>
      </div>
    </div>
  );
}

export default function AwardsAndVideosSection() {
  const [selectedAward, setSelectedAward] = useState<(typeof AWARD_PHOTOS)[number] | null>(null);

  return (
    <section className="py-24 lg:py-28 bg-[#FFFAF7] text-[#1D1510] border-b border-[#DBD7D4] relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#008CE2]/6 blur-[170px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4 px-3.5 py-1 rounded-full border border-[#008CE2]/30 bg-[#F0F7FF] text-[#008CE2] text-xs font-bold tracking-[0.2em] uppercase">
              <Trophy className="w-3.5 h-3.5" />
              Recognitions & Media Spotlight
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-[#1D1510] tracking-tight leading-tight">
              Honoured By Icons. <span className="text-[#008CE2]">Trusted By Millions.</span>
            </h2>
            <p className="text-[#716B67] text-base md:text-lg leading-relaxed mt-3">
              From News18 Bangla Leadership Conclave 2026 to CII and national dignitaries, watch our founder&apos;s journey and milestone awards.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF0E6] border border-[#FF6300]/30 text-[#FF6300] text-xs font-bold uppercase tracking-wider shrink-0">
            <Sparkles className="w-4 h-4" />
            18+ Prestigious Awards
          </div>
        </div>

        {/* 3 Endless Looping Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 mb-12 items-stretch">
          {ENDLESS_VIDEOS.map((video) => (
            <EndlessVideoCard key={video.id} video={video} />
          ))}
        </div>

        {/* Click-to-Play Video With Sound (On-Demand, Non-Looping) */}
        <div className="mb-16">
          <ShowroomTourVideo />
        </div>

        {/* Founder Awards & Trophies Gallery */}
        <div className="pt-10 border-t border-[#DBD7D4]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs uppercase font-bold tracking-[0.22em] text-[#FF6300] block mb-1">
                Hall Of Honour
              </span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#1D1510]">
                Founder Awards & Dignitary Moments
              </h3>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#008CE2]">
              <Award className="w-4 h-4" /> Click Any Photo To Enlarge
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {AWARD_PHOTOS.map((award, idx) => (
              <motion.div
                key={award.src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.3) }}
                onClick={() => setSelectedAward(award)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#DBD7D4] hover:border-[#008CE2] transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] w-full bg-[#F5F0ED] overflow-hidden border-b border-[#DBD7D4]">
                  <Image
                    src={award.src}
                    alt={award.title}
                    fill
                    loading={idx < 4 ? "eager" : "lazy"}
                    className={`object-cover ${award.objectPos} group-hover:scale-105 transition-transform duration-500`}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#FFFFFF]/90 text-[#1D1510] group-hover:bg-[#008CE2] group-hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-sm">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="p-3.5 sm:p-4">
                  <h4 className="text-xs sm:text-sm font-black uppercase tracking-tight text-[#1D1510] group-hover:text-[#008CE2] transition-colors line-clamp-1">
                    {award.title}
                  </h4>
                  <p className="text-[11px] text-[#716B67] mt-0.5 line-clamp-1">
                    {award.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Award Photos */}
      <AnimatePresence>
        {selectedAward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1510]/80 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setSelectedAward(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#DBD7D4] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedAward(null)}
                className="absolute top-3 right-3 z-20 p-2 rounded-full bg-[#FFFFFF]/95 border border-[#DBD7D4] text-[#1D1510] hover:text-[#FF6300] hover:border-[#FF6300] transition-colors cursor-pointer shadow-md"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative w-full aspect-[4/3] max-h-[75vh] bg-[#F5F0ED]">
                <Image
                  src={selectedAward.src}
                  alt={selectedAward.title}
                  fill
                  className="object-contain p-2"
                  priority
                />
              </div>
              <div className="p-5 bg-[#FFFFFF] border-t border-[#DBD7D4] flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-base sm:text-lg font-black uppercase tracking-tight text-[#1D1510]">
                    {selectedAward.title}
                  </h4>
                  <p className="text-xs text-[#716B67] mt-0.5">{selectedAward.subtitle}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#F0F7FF] text-[#008CE2] border border-[#BAE6FD] text-[10px] font-bold uppercase tracking-wider shrink-0">
                  Ashma Honour
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
