export interface WorkVideo {
  title: string;
  url: string;
}

export interface WorkItem {
  id: string;
  title: string;
  serviceSlug: "ai-reels" | "portfolio-website";
  thumbnail: string;
  videoUrl?: string;
  videos?: WorkVideo[];
  demoUrl?: string;
  clientName?: string;
  result?: string;
  tags: string[];
}

export const workItems: WorkItem[] = [
  {
    id: "sample-reel-1",
    title: "E-Commerce Product Reel",
    serviceSlug: "ai-reels",
    thumbnail: "/assets/work-ecommerce-reel.jpg",
    tags: ["AI Voiceover", "Kinetic Captions", "9:16 Vertical"],
    result: "Sample AI Reel showcasing product hook and dynamic audio.",
  },
  {
    id: "sample-reel-2",
    title: "Brand Story & Promotional Reel",
    serviceSlug: "ai-reels",
    thumbnail: "/assets/work-brand-reel.jpg",
    videoUrl: "/assets/bangla_toon_rahul_v2.mp4",
    videos: [
      {
        title: "Bangla Toon Promotional Reel",
        url: "/assets/bangla_toon_rahul_v2.mp4",
      },
      {
        title: "DocSheba Promotional Reel",
        url: "/assets/docsheba-promo.mp4",
      },
      {
        title: "Bangla Toon Reel v1",
        url: "/assets/bangla_toon_v1.mp4",
      },
    ],
    tags: ["Viral Hook", "Sound Design", "Full HD"],
    result: "High-retention reel concept engineered for social ads.",
  },
  {
    id: "sample-website-1",
    title: "Creative Studio Portfolio",
    serviceSlug: "portfolio-website",
    thumbnail: "/assets/work-portfolio-web.jpg",
    demoUrl: "/",
    tags: ["Next.js", "Mobile-First", "WhatsApp Direct"],
    result: "Sub-second load times and 100% responsive architecture.",
  },
];

