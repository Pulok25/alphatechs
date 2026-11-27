# Alpha Techs Website

> High-Impact AI Reels & Modern Websites That Grow Your Business.  
> Official web platform for **Alpha Techs**, a creative tech agency based in Dhaka, Bangladesh, empowering small and medium businesses with fast AI-made video reels and high-converting, mobile-first portfolio websites.

---

## 🚀 Tech Stack

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/) with React 19
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict mode)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with custom design system tokens
- **Icons:** [Lucide React](https://lucide.dev/)
- **Bundler / Compiler:** Turbopack
- **Hosting Target:** [Vercel](https://vercel.com/)

---

## 📦 Getting Started

### Prerequisites

- **Node.js:** v18.18.0 or later (Node v20+ / v22 recommended)
- **npm:** v9.0.0 or later

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Pulok25/alphatechs.git
   cd alphatechs
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your credentials (see [Environment Variables](#-environment-variables) below).

4. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env.local`:

| Variable | Description | Required? |
|---|---|---|
| `RESEND_API_KEY` | Resend API key for sending contact form notifications | Optional in dev / Required for form API |
| `CONTACT_TO_EMAIL` | Destination inbox for contact form submissions | Optional (defaults to site email) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 tracking ID (`G-XXXXXXXXXX`) | Optional |

---

## 🗂️ Project Structure

```
├── app/
│   ├── about/page.tsx           # About page (story, values, ethics)
│   ├── contact/page.tsx         # Contact channels & inquiry form
│   ├── services/
│   │   ├── page.tsx             # All services catalog
│   │   └── [slug]/page.tsx      # Dynamic SSG service detail page
│   ├── work/page.tsx            # Portfolio & work samples
│   ├── globals.css              # Custom styling, design tokens & font stacks
│   ├── layout.tsx               # Root layout (Header, Footer, Floating WhatsApp)
│   └── page.tsx                 # Home page (Hero, services snapshot, value props)
├── assets/                      # Media assets & work thumbnails
├── components/
│   ├── Header.tsx               # Sticky navigation with mobile menu & CTA
│   ├── Footer.tsx               # High-contrast dark footer with instant channels
│   └── FloatingWhatsApp.tsx     # Persistent floating WhatsApp contact button
├── data/
│   ├── services.ts              # Data-driven service definitions
│   ├── site.ts                  # Brand metadata, phone, WhatsApp & Messenger
│   ├── testimonials.ts          # Verified client testimonials (empty by default)
│   └── work.ts                  # Portfolio work items
├── lib/
│   └── utils.ts                 # WhatsApp URL & Messenger URL generators, cn()
├── BRIEF.md                     # Business rules and project specification
├── DESIGN.md                    # Design analysis, tokens, and wireframes
└── tailwind.config.ts           # Custom Tailwind theme and color tokens
```

---

## 📝 How to Manage Data-Driven Content

All website content is managed through typed data files inside `/data`. You **never** need to touch UI components to add services or work items.

### 1. How to Add a New Service

Open `data/services.ts` and append a new object to the `services` array:

```typescript
{
  slug: "custom-service-slug",
  title: "Service Title Here",
  shortDescription: "One-line summary for cards and search results.",
  longDescription: "Detailed paragraph explaining the service deliverables.",
  badge: "New", // optional pill badge
  deliveryTime: "24-48 Hours",
  priceRange: "Contact for quote",
  whatsappMessage: "Hi Alpha Techs, I want to inquire about Service Title Here.",
  ogImage: "/assets/og-image.jpg",
  status: "live", // "live" or "coming-soon"
  features: [
    { title: "Feature 1", description: "Details about this deliverable." },
    { title: "Feature 2", description: "Details about this deliverable." }
  ],
  processSteps: [
    { step: "01", title: "Briefing", description: "Initial consultation." }
  ],
  faq: [
    { question: "How does it work?", answer: "Explanation here." }
  ]
}
```
*Note: Adding a service automatically generates its `/services/[slug]` route via static parameters and updates the footer.*

### 2. How to Add a New Work Item / Portfolio Sample

Open `data/work.ts` and add an entry:

```typescript
{
  id: "sample-work-id",
  title: "Client Brand or Project Title",
  serviceSlug: "ai-reels", // or "portfolio-website"
  thumbnail: "/assets/your-image-file.jpg",
  tags: ["AI Voiceover", "Kinetic Captions", "9:16 Vertical"],
  result: "Brief summary of the outcome or deliverable.",
  demoUrl: "https://example.com" // optional live link
}
```

### 3. How to Add a Verified Testimonial

Open `data/testimonials.ts`:

```typescript
export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Tanvir Ahmed",
    business: "Dhaka Retail Co.",
    quote: "Alpha Techs delivered our AI reel within 24 hours. Great quality and attention to detail.",
    rating: 5
  }
];
```
> **Important Rule:** `testimonials.ts` is strictly empty by default. Per project constraints, **no fake reviews or placeholder testimonials are allowed**. The reviews section only renders when real, verified client entries exist in this array.

### 4. How to Update Site & Contact Details

Open `data/site.ts` to update phone number, WhatsApp number, Facebook link, or Messenger username:

```typescript
export const siteConfig = {
  brandName: "Alpha Techs",
  whatsappNumber: "01600929449",
  messengerUsername: "alphatechsbd",
  email: "hello@alphatechs.com",
  location: "Dhaka, Bangladesh",
  businessHours: "24 Hours (Always Open Online)",
  // ...
};
```

---

## 🎨 Design System Summary

- **Canvas Base:** Deep Obsidian Night (`#080C14`)
- **Card Surfaces:** Slate Midnight (`#0F172A`) with subtle border strokes (`#1E293B`)
- **Brand Accent:** Electric Cobalt (`#3B82F6`) & Cyber Cyan (`#06B6D4`)
- **Action Accent:** High-Impact Coral Flame (`#FF5722`) for order triggers
- **Chat Channels:** Official WhatsApp Emerald (`#25D366`) and Messenger Blue (`#0084FF`)
- **Mobile-First Conversions:** Direct deep-links to WhatsApp (`wa.me/8801600929449`) and Messenger with zero third-party chat widget bloat.

---

## 🚢 Deployment to Vercel

1. Push your repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import the `alphatechs` repository.
4. Set the Framework Preset to **Next.js**.
5. Add any required environment variables (e.g. `RESEND_API_KEY`).
6. Click **Deploy**.

---

## 📄 License

Private & Proprietary © 2026 Alpha Techs. All rights reserved.
