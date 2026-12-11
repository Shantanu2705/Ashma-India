"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryItems, type GalleryCategory, type GalleryItem } from "@/lib/gallery-data";

const FILTER_TABS: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All Highlights" },
  { id: "awards", label: "Awards & Honours" },
  { id: "products", label: "Studio Products" },
  { id: "installations", label: "Field Installations" },
];

export default function GalleryClient() {
  const [activeTab, setActiveTab] = useState<"all" | GalleryCategory>("all");
  const [visibleCount, setVisibleCount] = useState(16);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeTab === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeTab);

  const handleTabChange = (tab: "all" | GalleryCategory) => {
    setActiveTab(tab);
    setVisibleCount(16);
  };

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 16, filteredItems.length));
  };

  return (
    <>
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                isActive
                  ? "bg-[#FF6300] text-white border-[#FF6300] shadow-md"
                  : "bg-[#FFFFFF] text-[#1D1510] border-[#DBD7D4] hover:border-[#008CE2] hover:text-[#008CE2]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        {filteredItems.slice(0, visibleCount).map((item, idx) => (
          <div
            key={`${item.src}-${idx}`}
            onClick={() => setSelectedItem(item)}
            className="relative break-inside-avoid rounded-xl overflow-hidden group cursor-pointer border border-[#DBD7D4] hover:border-[#008CE2] bg-[#FFFFFF] transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <div className="relative w-full h-auto bg-[#F5F0ED]">
              <Image
                src={item.src}
                alt={item.title}
                width={600}
                height={800}
                loading={idx < 8 ? "eager" : "lazy"}
                className="object-cover w-full h-auto group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1510]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFFFFF] line-clamp-2">
                  {item.title}
                </span>
                <span className="p-1.5 rounded-full bg-[#FF6300] text-white shadow-sm shrink-0">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < filteredItems.length && (
        <div className="mt-16 text-center">
          <button
            type="button"
            onClick={loadMore}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#FF6300] hover:bg-[#E05500] text-white font-bold uppercase tracking-wider text-xs transition-all shadow-[0_4px_16px_rgba(255,99,0,0.25)] cursor-pointer"
          >
            Load More Images ({filteredItems.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1510]/80 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#DBD7D4] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="absolute top-3 right-3 z-50 p-2.5 rounded-full bg-[#FFFFFF] border border-[#DBD7D4] text-[#1D1510] hover:text-[#FF6300] hover:border-[#FF6300] transition-colors cursor-pointer shadow-lg"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative w-full aspect-[4/3] max-h-[78vh] bg-[#F5F0ED]">
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  fill
                  className="object-contain p-2"
                  priority
                />
              </div>
              <div className="p-4 sm:p-5 bg-[#FFFFFF] border-t border-[#DBD7D4] flex items-center justify-between gap-4">
                <span className="text-sm font-black uppercase tracking-tight text-[#1D1510]">
                  {selectedItem.title}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#F0F7FF] text-[#008CE2] border border-[#BAE6FD] text-[10px] font-bold uppercase tracking-wider shrink-0">
                  {selectedItem.category}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
