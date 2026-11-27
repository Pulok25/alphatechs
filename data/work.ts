export interface WorkItem {
  id: string;
  title: string;
  serviceSlug: "ai-reels" | "portfolio-website";
  thumbnail: string;
  videoUrl?: string;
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
    thumbnail: "/assets/659064739_122253400796085163_3160489882476933292_n.jpg",
    tags: ["AI Voiceover", "Kinetic Captions", "9:16 Vertical"],
    result: "Sample AI Reel showcasing product hook and dynamic audio.",
  },
  {
    id: "sample-reel-2",
    title: "Brand Story & Promotional Reel",
    serviceSlug: "ai-reels",
    thumbnail: "/assets/659064739_122253400796085163_3160489882476933292_n.jpg",
    tags: ["Viral Hook", "Sound Design", "Full HD"],
    result: "High-retention reel concept engineered for social ads.",
  },
  {
    id: "sample-website-1",
    title: "Creative Studio Portfolio",
    serviceSlug: "portfolio-website",
    thumbnail: "/assets/659064739_122253400796085163_3160489882476933292_n.jpg",
    demoUrl: "/",
    tags: ["Next.js", "Mobile-First", "WhatsApp Direct"],
    result: "Sub-second load times and 100% responsive architecture.",
  },
];

