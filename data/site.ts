export interface SocialLink {
  name: string;
  url: string;
  icon?: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  description: string;
  phone: string;
  whatsappNumber: string;
  messengerUsername: string;
  email: string;
  location: string;
  businessHours: string;
  socials: {
    facebook: string;
    whatsapp: string;
    messenger: string;
  };
  navigation: Array<{
    label: string;
    href: string;
  }>;
}

export const siteConfig: SiteConfig = {
  brandName: "Alpha Techs",
  tagline: "High-Impact AI Reels & Modern Websites That Grow Your Business",
  description:
    "Bangladeshi creative tech agency empowering small & medium businesses with fast AI-made video reels and high-converting, mobile-first portfolio websites.",
  phone: "01600929449",
  whatsappNumber: "01600929449",
  messengerUsername: "alphatechsbd",
  email: "hello@alphatechs.com",
  location: "Dhaka, Bangladesh",
  businessHours: "24 Hours (Always Open Online)",
  socials: {
    facebook: "https://www.facebook.com/alphatechsbd",
    whatsapp: "https://wa.me/8801600929449",
    messenger: "https://m.me/alphatechsbd",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

