export type GalleryCategory = "awards" | "products" | "installations";

export interface GalleryItem {
  src: string;
  title: string;
  category: GalleryCategory;
}

export const galleryItems: GalleryItem[] = [
  // Founder Awards & Recognitions (ZIP 1 + ZIP 2 Awards)
  {
    src: "/images/awards/award-news18-trophy.jpg",
    title: "News18 Bangla Leadership Conclave 2026 Trophy",
    category: "awards",
  },
  {
    src: "/images/awards/award-news18-celebrity.jpg",
    title: "News18 Leadership Conclave Stage Felicitation",
    category: "awards",
  },
  {
    src: "/images/awards/award-bhaichung-bhutia.jpg",
    title: "With Indian Football Legend Bhaichung Bhutia",
    category: "awards",
  },
  {
    src: "/images/awards/award-celebrity-studio.jpg",
    title: "With Renowned Actress Debashree Roy",
    category: "awards",
  },
  {
    src: "/images/awards/award-arohan-excellence.jpg",
    title: "Arohan Entrepreneurial Excellence Award",
    category: "awards",
  },
  {
    src: "/images/awards/award-prof-frsc.jpg",
    title: "Honour with Prof. Dr. Mahendra Nath Roy (FRSC)",
    category: "awards",
  },
  {
    src: "/images/awards/award-news18-stage.jpg",
    title: "News18 Leadership Conclave 2026 Ceremony",
    category: "awards",
  },
  {
    src: "/images/awards/award-news18-panel.jpg",
    title: "News18 Bangla North Bengal Leadership Panel",
    category: "awards",
  },
  {
    src: "/images/awards/award-stage-partner-1.jpg",
    title: "Authorized Partner Award Presentation",
    category: "awards",
  },
  {
    src: "/images/awards/award-stage-partner-2.jpg",
    title: "Partner Recognition & Medal Ceremony",
    category: "awards",
  },
  {
    src: "/images/awards/award-ganesh-felicitation.jpg",
    title: "Community & Cultural Felicitation",
    category: "awards",
  },
  {
    src: "/images/awards/trophy-news18-2026.jpg",
    title: "News18 Gold Star Trophy 2026",
    category: "awards",
  },
  {
    src: "/images/awards/certificate-news18-2026.jpg",
    title: "News18 Certificate of Appreciation",
    category: "awards",
  },
  {
    src: "/images/awards/trophy-cabinet-cii-lions.jpg",
    title: "CII North Bengal & Lions Club Honours",
    category: "awards",
  },
  {
    src: "/images/awards/trophy-cabinet-cii-bar.jpg",
    title: "CII & Taxation Bar Association Recognitions",
    category: "awards",
  },
  {
    src: "/images/awards/trophy-lions-nursing.jpg",
    title: "Lions Club Emerging Award & Nursing Honour",
    category: "awards",
  },
  {
    src: "/images/awards/award-sharad-samman-2025.jpg",
    title: "Sharad Samman 2025 Token of Thanks",
    category: "awards",
  },
  {
    src: "/images/awards/award-zomsa-2026.jpg",
    title: "Zomsa Swim League 2026 Honour",
    category: "awards",
  },

  // Studio Product Showcase (ZIP 2 Products)
  {
    src: "/images/products/ro-purifiers/ashma-viat-navy.jpg",
    title: "Ashma VIAT Navy RO Purifier",
    category: "products",
  },
  {
    src: "/images/products/ro-purifiers/ashma-salto-studio.jpg",
    title: "Ashma SALTO Copper & Alkaline RO",
    category: "products",
  },
  {
    src: "/images/products/ro-purifiers/ashma-titanium-series.jpg",
    title: "Ashma Titanium Series Purifier",
    category: "products",
  },
  {
    src: "/images/products/ro-purifiers/ashma-stion-studio.jpg",
    title: "Ashma STION Copper & Alkaline RO",
    category: "products",
  },
  {
    src: "/images/products/ro-purifiers/ashma-mr-pure-black.jpg",
    title: "Ashma Mr. PURE Metallic Black RO",
    category: "products",
  },
  {
    src: "/images/products/ro-purifiers/ashma-next-tech-ro.jpg",
    title: "Ashma Next Technology Countertop RO",
    category: "products",
  },
  {
    src: "/images/products/chimneys/ashma-salvia-motion-studio.jpg",
    title: "Ashma SALVIA MOTION Kitchen Chimney",
    category: "products",
  },
  {
    src: "/images/products/chimneys/ashma-renceo-studio.jpg",
    title: "Ashma RENCÉO Architectural Chimney",
    category: "products",
  },
  {
    src: "/images/products/chimneys/ashma-eco-wabatah-chimney.jpg",
    title: "Ashma ECO Auto-Clean Chimney",
    category: "products",
  },
  {
    src: "/images/products/chimneys/ashma-salvia-motion-dark.jpg",
    title: "Ashma SALVIA MOTION Dark Edition",
    category: "products",
  },

  // Field Installations & Company Gallery
  ...Array.from({ length: 52 }, (_, i) => ({
    src: `/images/company-gallery/gallery-${i + 1}.jpeg`,
    title: `Ashma Field Installation #${i + 1}`,
    category: "installations" as const,
  })),
];

export const galleryImages = galleryItems.map((item) => item.src);
