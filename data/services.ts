export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  features: ServiceFeature[];
  processSteps: ProcessStep[];
  priceRange?: string;
  faq: FAQItem[];
  whatsappMessage: string;
  ogImage: string;
  status: "live" | "coming-soon";
  badge?: string;
  deliveryTime: string;
}

export const services: Service[] = [
  {
    slug: "ai-reels",
    title: "AI Reels Service",
    shortDescription:
      "High-impact AI-generated vertical video reels with natural voiceovers, kinetic captions, and viral hooks engineered for Facebook & TikTok.",
    longDescription:
      "Transform your product, service, or brand into high-converting vertical video reels. Every reel is produced with audience-retention scripting, natural AI voiceovers in English or Bangla, sound design, and animated subtitles tailored for social media ads and organic growth.",
    badge: "Most Popular",
    deliveryTime: "24-48 Hours",
    priceRange: "Contact for custom quote",
    whatsappMessage:
      "Hi Alpha Techs, I'm interested in your AI Reels service for my business. Please share details and pricing packages.",
    ogImage: "/assets/og-ai-reels.jpg",
    status: "live",
    features: [
      {
        title: "High-Retention Video Scripting",
        description:
          "Attention-grabbing 3-second hooks engineered to stop the scroll and drive action.",
      },
      {
        title: "AI Natural Voiceover",
        description:
          "Studio-grade vocal clarity in English or natural Bangla accents customized to your brand tone.",
      },
      {
        title: "Kinetic Animated Captions",
        description:
          "Dynamic, bold, styled subtitles with color highlights so viewers understand even on mute.",
      },
      {
        title: "Sound Design & Music",
        description:
          "Curated trending background audio, beat syncing, and sound effects for viral feel.",
      },
      {
        title: "Full 1080p HD (9:16)",
        description:
          "Optimized for Facebook Reels, Instagram Reels, TikTok, and YouTube Shorts.",
      },
      {
        title: "Revisions Included",
        description:
          "Prompt turnaround adjustments to make sure the final video matches your vision.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Send Details on WhatsApp",
        description:
          "Share your product, business topic, or photos with our team via WhatsApp.",
      },
      {
        step: "02",
        title: "Script & Hook Outline",
        description:
          "We structure an engaging 20–45s script with a strong opening hook and clear CTA.",
      },
      {
        step: "03",
        title: "AI Production & Editing",
        description:
          "We generate the voiceover, sync motion visuals, add kinetic captions, and grade the reel.",
      },
      {
        step: "04",
        title: "Delivery & Revisions",
        description:
          "You receive the 1080p video ready to publish. Quick revision rounds ensure 100% satisfaction.",
      },
    ],
    faq: [
      {
        question: "How fast do you deliver the AI reels?",
        answer:
          "Most single reels are delivered within 24 to 48 hours after receiving your product or business details.",
      },
      {
        question: "Can you create reels in Bangla as well as English?",
        answer:
          "Yes! We support natural-sounding Bangla voiceovers as well as modern English accents suited for both local Bangladeshi markets and global campaigns.",
      },
      {
        question: "What do I need to send to get started?",
        answer:
          "Just your product pictures or video clips, a brief idea of what you are selling, and your target audience. If you don't have video clips, our AI visual pipeline can generate visuals from your product photos.",
      },
      {
        question: "Are revisions included?",
        answer:
          "Yes, we provide revision rounds to adjust text captions, pacing, or audio to make sure you are completely satisfied.",
      },
    ],
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website Service",
    shortDescription:
      "Ultra-fast, mobile-first portfolio and landing pages built to showcase your business and turn visitors into WhatsApp leads.",
    longDescription:
      "Get a custom, lightning-fast portfolio or business landing page engineered for maximum mobile speed in Bangladesh. Includes WhatsApp & Messenger quick-contact buttons, domain setup assistance, and modern visual design that builds instant trust with your buyers.",
    badge: "High Conversion",
    deliveryTime: "3-5 Days",
    priceRange: "Contact for custom quote",
    whatsappMessage:
      "Hi Alpha Techs, I would like to build a Portfolio Website for my business. Please share details and packages.",
    ogImage: "/assets/og-portfolio-web.jpg",
    status: "live",
    features: [
      {
        title: "Mobile-First Architecture",
        description:
          "Engineered to load in under 1 second even on mobile 3G/4G connections across Bangladesh.",
      },
      {
        title: "Direct WhatsApp & Messenger CTAs",
        description:
          "One-tap conversion buttons that direct potential clients straight into your chat.",
      },
      {
        title: "Domain & Hosting Guidance",
        description:
          "Complete assistance setting up your `.com` or `.com.bd` domain and secure SSL certificate.",
      },
      {
        title: "Custom Responsive Design",
        description:
          "Clean layout showcasing your work, services, pricing, and contact information seamlessly.",
      },
      {
        title: "SEO & Social Sharing Ready",
        description:
          "Pre-configured OpenGraph tags, meta titles, and structured data for Google ranking and Facebook sharing.",
      },
      {
        title: "Zero Database Overhead",
        description:
          "Ultra-reliable static delivery with zero security vulnerabilities or server maintenance costs.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Consultation & Content",
        description:
          "We review your business goals, preferred sections, logo, and contact info via WhatsApp.",
      },
      {
        step: "02",
        title: "Wireframing & Visual Theme",
        description:
          "We set up your custom design system, color palette, and mobile-first page layout.",
      },
      {
        step: "03",
        title: "Development & Optimization",
        description:
          "We code your site using Next.js and Tailwind CSS, testing for mobile responsiveness and speed.",
      },
      {
        step: "04",
        title: "Launch & Domain Connection",
        description:
          "We connect your custom domain, test all contact links, and deploy your live site.",
      },
    ],
    faq: [
      {
        question: "How long does it take to build a portfolio website?",
        answer:
          "Standard portfolio and business landing pages are typically designed, developed, and launched within 3 to 5 business days.",
      },
      {
        question: "Will the website work fast on mobile phones in Bangladesh?",
        answer:
          "Absolutely. We build with static Next.js architecture and minimal bundle sizes, achieving 90+ Lighthouse mobile performance scores.",
      },
      {
        question: "Do you help with domain name registration?",
        answer:
          "Yes! We guide you step-by-step through choosing, purchasing, and connecting your custom domain name.",
      },
      {
        question: "How do customers contact me from the website?",
        answer:
          "Visitors can click floating or inline WhatsApp and Messenger buttons that immediately open a pre-filled chat with you, or they can submit the contact form.",
      },
    ],
  },
  {
    slug: "saas-automation",
    title: "SaaS & AI Workflows",
    shortDescription:
      "Automated lead management and AI content systems currently under active development. Join the priority waitlist.",
    longDescription:
      "Our upcoming suite of proprietary AI automation tools designed to automate repetitive business tasks, social media scheduling, and customer inquiry management for Bangladeshi businesses.",
    badge: "Coming Soon",
    deliveryTime: "In Development",
    whatsappMessage:
      "Hi Alpha Techs, I want to join the priority waitlist for your upcoming SaaS and AI automation tools.",
    ogImage: "/assets/og-saas.jpg",
    status: "coming-soon",
    features: [
      {
        title: "Automated Messenger Inquiries",
        description:
          "Smart automated responses for frequent customer queries on Facebook & WhatsApp.",
      },
      {
        title: "Content Batching Pipeline",
        description:
          "Streamlined tools to produce and schedule reels at scale for marketing teams.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Join Waitlist",
        description: "Submit your contact or WhatsApp to get early beta access.",
      },
      {
        step: "02",
        title: "Early Access",
        description: "Get notified when the platform opens for pilot testing.",
      },
    ],
    faq: [
      {
        question: "When will the SaaS product launch?",
        answer:
          "We are currently in closed testing. Contact us on WhatsApp to join our priority tester list.",
      },
    ],
  },
];

