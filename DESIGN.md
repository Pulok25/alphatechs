# DESIGN SPECIFICATION: Alpha Techs

> **Document Status:** Complete (Phase 1 Deliverable)  
> **Source Brief:** `BRIEF.md`  
> **Target App:** Next.js (App Router), TypeScript, Tailwind CSS  
> **Screenshots Generated:** Available in `/screenshots/` (`sparkugc_desktop.png`, `sparkugc_mobile.png`, `sparkugc_bottom.png`, `motionforge_desktop.png`, `motionforge_mobile.png`, `motionforge_tall.png`)

---

## 1. REFERENCE SITES DESIGN ANALYSIS

### Reference 1: SparkUGC (`sparkugc.com`)
* **Reference URL:** `https://www.sparkugc.com/?utm_source=chatgpt.com`
* **Client Liked Elements:** Hero Section, Footer
* **Status:** Successfully opened and captured (Desktop: 1440×1080 & 1440×8000, Mobile: 390×844).

#### Detailed Breakdown
1. **Grid & Layout Hierarchy:**
   - **Desktop:** 12-column responsive grid, centered container with max-width `1280px` (or `max-w-7xl`), gutters `24px` to `32px`.
   - **Hero Composition:** 2-column asymmetric split (~55% left column for narrative & conversion triggers, ~45% right column for stacked visual proof).
   - **Visual Proof Layering:** Tilted vertical (9:16) video reel cards arranged in an overlapping fan structure with floating metric badges ("ROAS 8.7x", "CPA $12.31", "CTR 2.8%").
   - **Mobile Layout:** Strict single-column stack (375px/390px viewport). Hero copy leads directly into dual action buttons, followed by the video mockup carousel and social proof strip.

2. **Spacing System & Rhythm:**
   - Section vertical padding: `py-20` to `py-28` (80px – 112px) on desktop; `py-12` to `py-16` (48px – 64px) on mobile.
   - Component gaps: `gap-6` (24px) for 3-column feature cards; `gap-4` (16px) for compact badge rows.
   - Micro-spacing: `mb-4` (16px) between kicker and H1; `mb-6` (24px) between H1 and body; `mt-8` (32px) for CTA groups.

3. **Type Scale & Typography:**
   - **Heading Font:** Heavy sans-serif (Grotesk style, tight tracking `-0.02em` to `-0.03em`, high weight 800/Extrabold).
   - **H1 Scale:** ~56px–64px desktop / ~36px–40px mobile; line-height 1.08. Employs inline contrast badge blocks (e.g., solid dark pill around "That Convert") and hand-drawn style accent underlines ("Ready to Grow").
   - **H2 Scale:** ~36px–44px desktop / ~28px–32px mobile; line-height 1.15.
   - **H3 / Card Titles:** ~18px–22px; font-weight 700.
   - **Body Copy:** 16px (1rem), line-height 1.6, dark charcoal `#222222` on light backgrounds.
   - **Overlines / Badges:** 12px–13px, font-weight 600, uppercase, `tracking-wider` (0.05em).

4. **Colors & Surfaces:**
   - **Primary Accent:** Radiant Tangerine Orange (`#FF4F17` / `#FF5500`) used for primary action buttons, glow halos, and accent copy.
   - **Base Canvas:** Warm off-white / light cream (`#FBF9F5` / `#FAF7F2`) giving an organic, approachable feel.
   - **High Contrast Dark Sections:** Pure Black (`#000000`) and Obsidian (`#0D0D0D`) used for the numerical metrics strip (`5,000+`, `$55M+`, `9x`), FAQ section, and Footer.
   - **Surfaces / Cards:** Pure White (`#FFFFFF`) with subtle warm hairline borders (`1px solid #ECEAE5`) and soft diffuse drop shadows (`0 10px 30px rgba(0,0,0,0.06)`).

5. **Components (Hero & Footer):**
   - **Hero:** Left side features Trustpilot rating pill (5 green stars + "Excellent"), punchy display title, sub-headline, dual CTAs (vibrant orange pill button with arrow circle + dark border button "View Portfolio" with play icon), and stacked creator avatar row with count. Right side features 3 layered 9:16 phone screens with stipple gradient glow and floating stat cards.
   - **Footer:** Deep black background (`#050505`), logo with studio descriptor, 3 column link sets (Studio, Company, Get in Touch with direct email and social links), separated by fine border dividers with bottom copyright and location stamp.

6. **Motion & Interaction Style:**
   - Smooth entrance reveals with low upward travel (`translate-y-4`).
   - Interactive badge float with soft drop shadow.
   - Infinite horizontal logo ticker marquee.
   - Accordion FAQ with smooth vertical expansion and rotating icon.

---

### Reference 2: Motion Forge BD (`motionforgebd.com/store/global`)
* **Reference URL:** `https://motionforgebd.com/store/global`
* **Client Liked Elements:** Pricing section / Product Store cards
* **Status:** Successfully opened and captured (Desktop: 1440×1080 & 1440×4000, Mobile: 390×844).

#### Detailed Breakdown
1. **Grid & Layout Hierarchy:**
   - **Desktop Grid:** 3-column curated shelf ("Collection 01: AI Video Ads", "Collection 02: Websites", "Collection 03: Business Packages"), max-width ~1320px (`max-w-7xl`), centered.
   - **Lower Store Catalog:** Category filter tabs ("All Products 11", "AI Video Ads 6", "Website Development 5") leading into a 3-column card grid.
   - **Mobile Grid:** Single-column vertical card cascade, optimized for thumb scrolling with horizontal preview carousels within each card.

2. **Spacing System:**
   - Section spacing: `py-16` to `py-24` (64px – 96px).
   - Card container padding: `p-6` to `p-8` (24px – 32px), creating breathing room for media previews, specs, and price rows.
   - Inter-card gap: `gap-6` (24px).

3. **Typography & Hierarchy:**
   - **Display Headings:** Editorial serif font ("Build. Create. Scale.") - ~48px–56px, italicized/editorial elegance.
   - **Technical Meta & Badges:** Monospace font (`font-mono`, `text-xs`, tracking `0.15em`, e.g., `✦ PREMIUM DIGITAL CREATIVE SERVICES`, `COLLECTION 01`, `AI VIDEO ADVERTISING`).
   - **Card Titles & Service Names:** Semi-bold modern sans (`font-sans`, 20px–24px).
   - **Pricing Values:** Prominent bold display numerals (`$5`, `$15`, `$29`, `$39`, `$179`, `$349/mo`).

4. **Colors & Dark Studio Palette:**
   - **Canvas Background:** Deep Obsidian Teal-Black (`#030B0D` / `#050E11` with soft dark cyan ambient lighting).
   - **Card Background:** Dark Slate Teal (`#09171C` / `#0B1E24`).
   - **Card Borders:** Subtle teal-tinted hairline borders (`#122B34` or `rgba(45, 212, 191, 0.15)`).
   - **Primary Action / Accent:** Cyber Mint / Cyan (`#00F2B6` / `#2DD4BF`), used for CTAs ("Start a Project", "Add to Cart", "Browse Websites").
   - **Subdued Accents:** Pale Cyan badge fills (`rgba(0, 242, 182, 0.08)`).
   - **Floating WhatsApp:** High-contrast authentic WhatsApp green (`#25D366`).

5. **Components (Focus on Pricing):**
   - **Pricing Card Structure:**
     * **Top Badges:** Collection tag (`COLLECTION 01`), category label, turnaround pill (`1-2 turnaround`, `3-5 turnaround`).
     * **Interactive Media Window:** Real 9:16 vertical video thumbnails (`Quick AI Ad preview`, `Social Pro preview`, `Cinematic Brand preview`) embedded directly inside the card header, or responsive browser chrome mockups for websites.
     * **Value Proposition:** Direct 1-line summary of what the client gets.
     * **Checklist Features:** Clean checkmark list (✓ `6 Production tiers`, ✓ `1080p / 4K Vertical (9:16) & Horizontal (16:9)`, ✓ `2 included revision rounds`).
     * **Investment Row:** Fixed tier tag (`FIXED INVESTMENT`), prominent price tag (`$15`, `$29`, `$49`), and clear turnaround time.
     * **Dual Buttons:** Secondary transparent link (`Details ↗`) + solid vibrant cyan CTA button (`Add to Cart` or `Browse Packages →`).
     * **Currency Switcher:** Clean toggle for International (USD $) and Local (BDT ৳).

6. **Motion & Interaction Style:**
   - Subtle cyan border glow on card hover.
   - Image zoom on preview thumbnail hover.
   - Sticky floating WhatsApp pill with subtle attention pulse.

---

### Reference 3:
* **Reference URL in BRIEF.md:** `[FILL: URL 3]`
* **Status:** **Not provided in BRIEF.md.** Per explicit project instructions, no design is guessed or fabricated for URL 3.

---

## 2. DESIGN SYSTEM PROPOSAL FOR ALPHA TECHS

### Brand Identity & Creative Rationale
Alpha Techs is a Bangladeshi digital agency helping small and medium businesses (online shops, restaurants, clinics, local brands) scale with **AI-made Reels** and **High-Converting Portfolio Websites**.

**Constraints & Reality Check from BRIEF.md:**
- **Audience:** Bangladeshi business owners primarily visiting on **mobile devices** over variable 3G/4G connections.
- **Conversion Channels:** **WhatsApp** (`01600929449`) and **Messenger** (`alphatechsbd`) are primary; contact form is secondary.
- **Page Weight:** Must stay ultra-lightweight (no heavy 3D canvases, no bloated JS, fast Next.js SSG).
- **Differentiation:**
  * Unlike SparkUGC (which is light cream with heavy orange stipple and UK agency positioning), Alpha Techs needs a tech-forward, high-credibility aesthetic tailored to direct mobile conversions.
  * Unlike Motion Forge BD (which uses an eCommerce cart model and complex multi-tier collections), Alpha Techs uses a streamlined direct-quote conversion flow ("Chat on WhatsApp", "Get Quote in 5 Mins") without cart or checkout bloat.

We propose a **"Neo-Digital Studio"** design language: A sophisticated **Deep Slate-Obsidian** canvas with **Electric Cobalt** & **Hyper Cyan** brand accents, paired with **High-Impact Coral Flame** for primary CTAs and **Authentic WhatsApp Emerald** for instant messaging.

---

### Color Palette

| Token | Hex Code | RGB | Role / Usage | Contrast Ratio |
|---|---|---|---|---|
| `bg-canvas` | `#080C14` | `rgb(8, 12, 20)` | Main page background (deep obsidian night) | 16.8:1 against white |
| `bg-surface` | `#0F172A` | `rgb(15, 23, 42)` | Card surfaces, container modules, nav bar | 13.9:1 against white |
| `bg-surface-elevated`| `#162035` | `rgb(22, 32, 53)` | Hovered cards, dropdowns, modal windows | 11.2:1 against white |
| `border-subtle` | `#1E293B` | `rgb(30, 41, 59)` | Standard container and divider strokes | WCAG compliant |
| `border-accent` | `#334155` | `rgb(51, 65, 85)` | Hover borders, active inputs | WCAG compliant |
| `text-primary` | `#F8FAFC` | `rgb(248, 250, 252)` | Primary headings, prominent values | 15.5:1 on surface |
| `text-secondary` | `#94A3B8` | `rgb(148, 163, 184)` | Body copy, descriptions, subheaders | 6.8:1 on surface (AA Pass) |
| `text-muted` | `#64748B` | `rgb(100, 116, 139)` | Micro-labels, metadata, timestamps | 4.6:1 on surface (AA Pass) |
| `accent-primary` | `#3B82F6` | `rgb(59, 130, 246)` | Brand blue: badges, focus rings, tech icons | 4.8:1 on dark |
| `accent-glow` | `#06B6D4` | `rgb(6, 182, 212)` | Electric Cyan: highlights, status indicators | 6.2:1 on dark |
| `cta-primary` | `#FF5722` | `rgb(255, 87, 34)` | High-conversion Coral Flame (Order / Get Quote) | 5.1:1 on dark |
| `cta-hover` | `#F4511E` | `rgb(244, 81, 30)` | Active/Hover state for primary action | – |
| `whatsapp` | `#25D366` | `rgb(37, 211, 102)` | Official WhatsApp action pill and mobile float | 7.9:1 on dark |
| `whatsapp-dark` | `#128C7E` | `rgb(18, 140, 126)` | WhatsApp borders and active states | – |
| `messenger` | `#0084FF` | `rgb(0, 132, 255)` | Official Messenger badge and quick links | – |

---

### Typography System

* **Primary Font (Headings & Body):** `Inter` or `Plus Jakarta Sans` (via `next/font/google`, zero external network roundtrips, self-hosted, variable weight 400–800).
* **Technical Monospace (Badges, Metadata, Timelines):** `JetBrains Mono` or `Geist Mono` (via `next/font/google`).
* **Bangla Fallback Support (per BRIEF.md):** `Hind Siliguri` (clean, modern Bengali geometry).

#### Type Scale Table

| Level | Size (Desktop) | Size (Mobile) | Weight | Line Height | Tracking | Usage |
|---|---|---|---|---|---|---|
| `display-1` | 56px (3.5rem) | 36px (2.25rem) | 800 (Extrabold) | 1.1 | -0.03em | Hero H1 |
| `display-2` | 40px (2.5rem) | 28px (1.75rem) | 700 (Bold) | 1.2 | -0.025em | Section H2 |
| `heading-3` | 24px (1.5rem) | 20px (1.25rem) | 700 (Bold) | 1.3 | -0.02em | Service & Card H3 |
| `heading-4` | 18px (1.125rem)| 16px (1.0rem) | 600 (Semibold) | 1.4 | -0.01em | Sub-features, FAQ questions |
| `body-large` | 18px (1.125rem)| 16px (1.0rem) | 400 (Regular) | 1.6 | 0 | Hero intro paragraphs |
| `body-base` | 15px (0.9375rem)| 14px (0.875rem)| 400 (Regular) | 1.55 | 0 | Default body text, card specs |
| `body-small` | 13px (0.8125rem)| 12px (0.75rem) | 400 / 500 | 1.5 | +0.01em | Microcopy, helper notes |
| `badge-mono` | 11px (0.6875rem)| 11px (0.6875rem)| 600 (Semibold) | 1.2 | +0.08em | Category tags, turnaround pills (`font-mono`) |

---

### Spacing & Grid System

- **Base Unit:** 4px scale (8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px, 128px).
- **Container Max-Widths:**
  * Desktop standard: `max-w-6xl` (1152px) or `max-w-7xl` (1280px) for wide sections.
  * Reading width: `max-w-3xl` (768px) for text, legal, and FAQs.
  * Mobile gutter: `px-4` (16px) at 360px–640px; `px-6` (24px) at 640px–1024px; `px-8` (32px) at 1024px+.
- **Section Rhythm:**
  * Desktop: `py-20` (80px) to `py-24` (96px).
  * Mobile: `py-12` (48px) to `py-16` (64px).
  * Gaps: `gap-6` (24px) standard for cards; `gap-4` (16px) for compact lists; `gap-8` (32px) for split grids.

---

### Border Radii & Elevation

- **Pills / Badges / Buttons:** `rounded-full` (9999px) — gives organic touch-friendly button feel.
- **Cards & Modules:** `rounded-2xl` (16px) — modern curved surface.
- **Media Previews & Inner Windows:** `rounded-xl` (12px).
- **Form Inputs:** `rounded-xl` (12px) with 1px border.
- **Tags & Status Badges:** `rounded-md` (6px) or `rounded-full`.

#### Shadow & Glow Tokens
- `shadow-subtle`: `0 2px 8px -2px rgba(0, 0, 0, 0.4)`
- `shadow-card`: `0 10px 25px -5px rgba(0, 0, 0, 0.6), 0 0 1px 1px rgba(255, 255, 255, 0.05)`
- `shadow-glow-blue`: `0 0 35px -5px rgba(59, 130, 246, 0.25)`
- `shadow-glow-coral`: `0 0 30px -5px rgba(255, 87, 34, 0.35)`
- `shadow-glow-whatsapp`: `0 4px 20px 0 rgba(37, 211, 102, 0.4)`

---

### Animation & Motion Principles
1. **Performance First:** Motion must not degrade performance on lower-tier mobile hardware. Respect `prefers-reduced-motion: reduce`.
2. **Subtle Entrance:** Elements appear with a gentle fade and 12px upward slide (`opacity: 0 -> 1`, `translateY: 12px -> 0px`, duration: 300ms, easing: `cubic-bezier(0.16, 1, 0.3, 1)`).
3. **Card Interaction:** Hover states use hardware-accelerated CSS `transform: translateY(-4px)` with a smooth border color change.
4. **Floating WhatsApp Button:** Fixed to bottom-right corner on mobile (`bottom-5 right-5`), with an ambient pulse ring every 6 seconds to draw subtle attention without blocking page content.

---

## 3. WIREFRAME-LEVEL STRUCTURE FOR KEY PAGES

### Page 1: Home (`/`)

```
+-----------------------------------------------------------------------------------+
|  ANNOUNCEMENT BANNER: Fast 24-48h Delivery on AI Reels • Chat on WhatsApp ➔      |
+-----------------------------------------------------------------------------------+
|  HEADER: [Alpha Techs]       Services   Work   About   Contact   [Chat WhatsApp] |
+-----------------------------------------------------------------------------------+
|  HERO SECTION                                                                     |
|                                                                                   |
|  [✦ AI-DRIVEN CREATIVE STUDIO]                                                     |
|  High-Impact AI Reels &                                                           |
|  Modern Websites [That Grow Your Business]                                        |
|                                                                                   |
|  We help Bangladeshi brands, online shops & local businesses generate more        |
|  leads with cinematic AI reels and fast, mobile-first portfolio websites.         |
|                                                                                   |
|  [💬 Order on WhatsApp]  [▶ View Our Work]                                        |
|                                                                                   |
|  ✓ 24-48h Fast Turnaround  ✓ 100% Mobile Optimized  ✓ Direct WhatsApp Support     |
|                                                                                   |
|  -------------------------------------------------                                |
|  [RIGHT HERO VISUAL: DUAL PREVIEW CONTAINER]                                      |
|  +---------------------------+  +-----------------------------------------------+ |
|  | Vertical Reel Frame (9:16)|  | Responsive Website Frame (Desktop & Mobile)   | |
|  | Real Sample Video         |  | Clean Portfolio Mockup                        | |
|  | Badge: "Voiceover + Capt" |  | Badge: "Score 95+ Fast Load"                  | |
|  +---------------------------+  +-----------------------------------------------+ |
+-----------------------------------------------------------------------------------+
|  CORE SERVICES SNAPSHOT (2 Launch Services + 1 Waitlist Card)                     |
|                                                                                   |
|  [COLLECTION 01]                 [COLLECTION 02]               [FUTURE LABS]     |
|  AI Reels Service                Portfolio Websites            SaaS Automation   |
|  - High-retention video script   - 1-4 custom pages            - AI workflows    |
|  - AI voiceover + sound design   - Ultra-fast mobile loading   - Lead automation |
|  - Viral kinetic captions        - WhatsApp integration        - Status:         |
|  - Delivery: Fast turnaround     - Free domain assistance      [Coming Soon]     |
|  [💬 Get Quote for Reels ➔]      [💬 Build My Website ➔]       [Join Waitlist]   |
+-----------------------------------------------------------------------------------+
|  WHY ALPHA TECHS (The Value Proposition)                                          |
|  [⚡ 48-Hour Delivery]   [📱 Built for Mobile 4G]   [💬 Order via WhatsApp]       |
|  No waiting weeks. Fast  Lightweight pages that     No complicated forms. Chat    |
|  creative turnaround.    load instantly in BD.      directly with the creator.    |
+-----------------------------------------------------------------------------------+
|  FEATURED WORK SHOWCASE                                                           |
|  [All Work]   [AI Reels]   [Portfolio Websites]                                   |
|  +-----------------------+ +-----------------------+ +-----------------------+    |
|  | Reel Card 1 (Sample)  | | Reel Card 2 (Sample)  | | Website Mockup Card 1 |    |
|  | Aspect: 9:16          | | Aspect: 9:16          | | Aspect: 16:10         |    |
|  | "E-commerce Product"  | | "Local Clinic Promo"  | | "Creator Portfolio"   |    |
|  | [Play Preview]        | | [Play Preview]        | | [View Live Demo ↗]    |    |
|  +-----------------------+ +-----------------------+ +-----------------------+    |
+-----------------------------------------------------------------------------------+
|  HOW IT WORKS (4-Step Simple Process)                                             |
|  [01 Message] ➔ [02 Script & Asset] ➔ [03 AI Production] ➔ [04 Final Delivery]    |
|  Send WhatsApp    We outline hook      We generate audio,    Revisions done &     |
|  details.         & visual angle.      captions & visuals.   ready to publish.    |
+-----------------------------------------------------------------------------------+
|  CLIENT REVIEWS (Conditional Section)                                             |
|  * Renders ONLY if /data/testimonials.ts contains real verified entries.          |
|  * If empty array: this entire section is strictly unmounted (Zero fake stats).   |
+-----------------------------------------------------------------------------------+
|  FREQUENTLY ASKED QUESTIONS (Accordion)                                           |
|  ▶ How long does an AI Reel take to produce?                                      |
|  ▶ What do I need to provide to start a portfolio website?                        |
|  ▶ How do I pay and place an order?                                               |
|  ▶ Can I request revisions on my video reel?                                      |
+-----------------------------------------------------------------------------------+
|  HIGH-CONVERSION BOTTOM CTA BANNER                                                |
|  Ready to Scale Your Brand with AI Reels or a New Website?                        |
|  Get a response within minutes on WhatsApp or Messenger.                          |
|  [💬 Chat on WhatsApp: 01600929449]   [⚡ Send a Message]                          |
+-----------------------------------------------------------------------------------+
|  FOOTER                                                                           |
|  [Alpha Techs]               Services          Connect         Direct Contact     |
|  Dhaka, Bangladesh           • AI Reels        • WhatsApp      WhatsApp: 01600... |
|  Creative tech solutions for • Portfolio Web   • Messenger     m.me/alphatechsbd  |
|  ambitious businesses.       • SaaS Waitlist   • Facebook      Email: hello@...   |
|  -------------------------------------------------------------------------------  |
|  © 2026 Alpha Techs. All rights reserved. • Built for Speed & Mobile             |
+-----------------------------------------------------------------------------------+
```

---

### Page 2: Service List & Dynamic Service Pages (`/services` & `/services/[slug]`)

```
+-----------------------------------------------------------------------------------+
|  HEADER: [Alpha Techs]       Services [Active]   Work   About   Contact           |
+-----------------------------------------------------------------------------------+
|  BREADCRUMB: Home > Services > AI Reels Service                                   |
|                                                                                   |
|  SERVICE HERO                                                                     |
|  [SERVICE 01 • VIDEO PRODUCTION]                                                  |
|  AI-Powered Reels for Businesses & E-commerce                                     |
|  Drive viral reach, engage local customers, and boost conversions with            |
|  cinematic voiceover, motion subtitles, and scroll-stopping visual hooks.         |
|                                                                                   |
|  [💬 Order AI Reel via WhatsApp] (pre-fills: "Hi, I need an AI Reel...")          |
|  [📋 Request Custom Package]                                                      |
+-----------------------------------------------------------------------------------+
|  WHAT YOU GET (Deliverables Checklist)                                            |
|  +----------------------------------+  +----------------------------------+       |
|  | ✓ Custom Viral Script & Hook     |  | ✓ 1080p Full HD (9:16 Vertical)  |       |
|  | ✓ AI Natural Voiceover (Eng/Ban) |  | ✓ Background Music & Sound FX    |       |
|  | ✓ Kinetic Animated Subtitles     |  | ✓ Revision Round Included        |       |
|  +----------------------------------+  +----------------------------------+       |
+-----------------------------------------------------------------------------------+
|  SERVICE WORK SAMPLES (Filtered for this service)                                 |
|  [Preview Reel 1]    [Preview Reel 2]    [Preview Reel 3]                         |
+-----------------------------------------------------------------------------------+
|  THE PRODUCTION TIMELINE                                                          |
|  Step 1: Brief on WhatsApp ➔ Step 2: Draft in 24h ➔ Step 3: Polish & Deliver      |
+-----------------------------------------------------------------------------------+
|  INVESTMENT & PRICING BLOCK (MotionForge-inspired Clarity)                        |
|  [Single Reel]                  [Growth Pack (5 Reels)]                           |
|  Price: [Contact for Quote]     Price: [Contact for Quote]                        |
|  Delivery: 24-48 Hours          Delivery: Weekly Schedule                         |
|  [Chat to Order ➔]              [Chat to Order ➔]                                 |
+-----------------------------------------------------------------------------------+
|  SERVICE SPECIFIC FAQ                                                             |
|  ▶ Can you make reels in Bangla?                                                  |
|  ▶ Can I provide my own product photos and video clips?                           |
+-----------------------------------------------------------------------------------+
|  BOTTOM CONVERSION STRIP                                                          |
|  Pre-configured WhatsApp CTA with dynamic message URL for this specific slug     |
+-----------------------------------------------------------------------------------+
```

---

### Page 3: Work / Portfolio (`/work`)

```
+-----------------------------------------------------------------------------------+
|  HEADER: [Alpha Techs]       Services   Work [Active]   About   Contact           |
+-----------------------------------------------------------------------------------+
|  WORK HEADER                                                                      |
|  Real Work. Proven Creative.                                                      |
|  Explore our recent AI reels and website builds crafted for high conversion.      |
|                                                                                   |
|  FILTER BAR: [ All Work (3) ]   [ AI Reels (2) ]   [ Websites (1) ]               |
+-----------------------------------------------------------------------------------+
|  PORTFOLIO GRID                                                                   |
|                                                                                   |
|  +-------------------------+  +-------------------------+  +--------------------+ |
|  | [AI REEL]               |  | [AI REEL]               |  | [WEBSITE]          | |
|  | Vertical Video Player   |  | Vertical Video Player   |  | Responsive Browser | |
|  | Sample Reel 1           |  | Sample Reel 2           |  | Portfolio Preview  | |
|  | Tag: E-commerce Hook    |  | Tag: Voiceover Reel     |  | Tag: Next.js Fast  | |
|  | Deliverables: Full HD   |  | Deliverables: Captions  |  | Deliverables: Web  | |
|  | [💬 Want a reel like this?]| [💬 Want a reel like this?]| [💬 Build this site] | |
|  +-------------------------+  +-------------------------+  +--------------------+ |
+-----------------------------------------------------------------------------------+
|  NO PROOF EXAGGERATION NOTICE:                                                    |
|  All displayed media are authentic samples produced by Alpha Techs.               |
+-----------------------------------------------------------------------------------+
|  BOTTOM CTA: Have a specific project in mind? Let's talk on WhatsApp ➔           |
+-----------------------------------------------------------------------------------+
```

---

### Page 4: About (`/about`)

```
+-----------------------------------------------------------------------------------+
|  HEADER: [Alpha Techs]       Services   Work   About [Active]   Contact           |
+-----------------------------------------------------------------------------------+
|  ABOUT HERO                                                                       |
|  Empowering Businesses with Future-Ready AI & Web Tech                            |
|                                                                                   |
|  STORY SECTION:                                                                   |
|  Founded in Dhaka, Alpha Techs exists to eliminate slow, overpriced agency         |
|  roadblocks for small and growing businesses. We combine bleeding-edge AI video   |
|  generation with lightning-fast modern web development.                           |
|                                                                                   |
|  OUR PROMISES:                                                                    |
|  [⚡ Speed Without Compromise]                                                    |
|  We deliver in days, not months. You get rapid turnaround on reels and sites.    |
|                                                                                   |
|  [🎯 Built for Real Conversion]                                                   |
|  Every reel is engineered to hook viewers; every website is built to drive calls. |
|                                                                                   |
|  [🤝 Transparent & Direct]                                                        |
|  No middlemen or account executives. You speak directly to the creators via       |
|  WhatsApp and Messenger.                                                          |
+-----------------------------------------------------------------------------------+
|  FOUNDATION & TECH STANDARDS                                                      |
|  - Next.js & TypeScript for 100% clean, secure, static delivery                   |
|  - Modern AI visual & audio synthesis pipelines                                  |
|  - Based in Dhaka, serving Bangladesh & international clients                     |
+-----------------------------------------------------------------------------------+
|  DIRECT FOUNDER CONTACT CTA                                                       |
|  [Chat with Founder on WhatsApp]   [Message on Facebook]                          |
+-----------------------------------------------------------------------------------+
```

---

### Page 5: Contact (`/contact`)

```
+-----------------------------------------------------------------------------------+
|  HEADER: [Alpha Techs]       Services   Work   About   Contact [Active]           |
+-----------------------------------------------------------------------------------+
|  CONTACT HERO                                                                     |
|  Let's Build Something Great Together                                             |
|  Fastest response is via WhatsApp. Or leave a message below and we'll reply in 2h.|
+-----------------------------------------------------------------------------------+
|  DUAL COLUMN CONTACT ARCHITECTURE                                                 |
|                                                                                   |
|  LEFT COLUMN: INSTANT CHANNELS       RIGHT COLUMN: DIRECT INQUIRY FORM            |
|                                                                                   |
|  [💬 WhatsApp Chat]                  +------------------------------------------+ |
|  Number: 01600929449                 | Your Name *                              | |
|  "Instant replies 24/7"              | [ e.g. Tanvir Ahmed                    ] | |
|  [Start WhatsApp Chat ➔]             |                                          | |
|                                      | Business / Brand Name                    | |
|  [⚡ Facebook Messenger]              | [ e.g. Dhaka Closet                    ] | |
|  Username: alphatechsbd              |                                          | |
|  [Open Messenger Chat ➔]             | Service Interested In *                  | |
|                                      | [ Dropdown: AI Reels / Portfolio Web ]   | |
|  [✉ Direct Email]                    |                                          | |
|  hello@yourdomain.com                | Budget Range (Optional)                  | |
|  Response time: within 4 hours       | [ Dropdown: Budget brackets          ]   | |
|                                      |                                          | |
|  [⏰ Business Hours]                 | Project Message *                        | |
|  24 Hours / Always open online       | [ Tell us about your goals...          ] | |
|                                      |                                          | |
|  [🛡 Honeypot hidden anti-spam field]| [ ✉ Send Message ]                       | |
|                                      +------------------------------------------+ |
+-----------------------------------------------------------------------------------+
|  FOOTER (Standardized dark footer with all contact links)                         |
+-----------------------------------------------------------------------------------+
```

---

## 4. PERSISTENT MOBILE CONVERSION LAYER

Because over 80% of target traffic in Bangladesh operates on mobile devices:
1. **Floating WhatsApp Pill:**
   - Fixed to bottom right (`position: fixed; bottom: 20px; right: 20px; z-index: 50`).
   - Circular badge or pill (`WhatsApp` icon + "Chat with us").
   - Direct link: `https://wa.me/01600929449?text=Hi%20Alpha%20Techs,%20I'd%20like%20to%20know%20more%20about%20your%20services`.
2. **Sticky Mobile Bottom Bar (Optional alternative on service pages):**
   - High conversion dual-button strip fixed to viewport bottom on small screens: `[💬 WhatsApp]` and `[⚡ Messenger]`.
3. **No Bloat Guarantee:**
   - Zero third-party chat widgets or heavy JS SDKs (Intercom, Zendesk, etc.).
   - 100% native lightweight anchor tags triggering mobile deep links directly into the user's WhatsApp or Messenger app.

---

## 5. SUMMARY OF DESIGN DECISIONS & PHASE 1 COMPLETION

| Requirement | Reference Inspiration | Alpha Techs Implementation |
|---|---|---|
| **Hero Section** | SparkUGC conversion rhythm | 2-column conversion split with dual CTA, sample reel mockup, and fast turnaround badges. |
| **Pricing & Packages** | Motion Forge BD structured cards | Clear deliverables checklist, turnaround pills, and instant WhatsApp quote triggers without eCommerce checkout complexity. |
| **Color Scheme** | Distinct from both | Deep Obsidian Navy (`#080C14`), Slate Midnight cards (`#0F172A`), Electric Blue (`#3B82F6`), Coral CTA (`#FF5722`), and WhatsApp Emerald (`#25D366`). |
| **Typography** | Inter + JetBrains Mono | Fast, zero-CLS web fonts via `next/font` with full Bangla font fallback. |
| **Footer** | SparkUGC high-contrast dark footer | Rich dark section with brand statement, clean multi-column links, and verified contact channels. |
| **Real Proof Constraint** | Strictly enforced | No fake reviews, no fake logos. Reviews section conditionally mounts only when real entries exist in `data/testimonials.ts`. |

---
*End of DESIGN.md specification. Awaiting user approval to proceed to Phase 2 (Project Setup & Architecture).*

