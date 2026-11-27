# BRIEF: Alpha Techs Website
 
> Instruction to the agent: Read this file fully before every phase. Anything marked [FILL] is missing information. If a [FILL] item blocks your work, ask me. Do NOT invent facts, prices, client names, stats, or reviews.
 
## 1. BUSINESS CONTEXT
 
- Brand name: Alpha Techs
- What it is: [FILL: one-line description, e.g. "A Bangladeshi digital agency helping small businesses grow with AI-made reels and websites"]
- Current presence: Facebook Page only: [FILL: Facebook Page link]
  - Use the page ONLY to understand brand name, tone, and services. If you cannot open it (login wall), do NOT guess. Ask me to paste the text.
- Location: [FILL: city, e.g. Dhaka, Bangladesh]
- Team: [FILL: solo / number of people, names and roles if they should appear on the About page]
- Brand story (for About page): [FILL: 3-5 sentences, why Alpha Techs exists, who it helps]
### Services at launch
1. **AI Reels Service**
   - What the client gets: [Ai reels video for business,voiceover, caption , reviews]
   - Delivery time: [on time]
   - Price range (optional): [FILL or "do not show price, show 'Contact for quote'"]
2. **Portfolio Website Service**
   - What the client gets: [FILL, e.g. pages, mobile-ready, domain help]
   - Delivery time: [with in ]
   - Price range (optional): [FILL or "do not show price"]
### Future services (do not build now, structure must allow them)
- SaaS product: [FILL: name/idea if any]. Show as status "coming-soon" with a contact/waitlist CTA only.
- Others: [FILL or "not decided yet"]
### Real proof I have today (use ONLY this)
- Sample reels/work: files in /assets/ [FILL: list file names + what each is]
- Real client work done so far: [FILL: number, can be 0]
- Real testimonials: [FILL: none yet / paste real text with permission]
- Facebook Page followers/reviews I may show: [FILL or "none"]
## 2. TARGET AUDIENCE
 
- Who: small and medium business owners in Bangladesh (online shops, restaurants, clinics, local brands) [FILL: adjust]
- Device: mostly mobile, often slow connection. Page weight must stay low.
- How they order: Messenger and WhatsApp first, email second.
## 3. GOALS
 
- Primary: visitors click WhatsApp / Messenger / email or submit the contact form.
- Secondary: build trust (real work, clear process, real person behind it) and rank on Google over time.
## 4. LANGUAGE & BRAND
 
- Site language: [FILL: choose ONE: English OR Bangla]. No bilingual in the MVP.
- Tone: [FILL: e.g. friendly and professional / bold and modern]
- Brand colors: [FILL: hex codes] or "propose a palette that fits a tech/creative agency"
- Logo: /assets/[FILL: file name] or "not available, use text wordmark for now"
- Fonts: if Bangla, use Hind Siliguri or Noto Sans Bengali via next/font.
## 5. CONTACT DETAILS (go into /data/site.ts)
 
- WhatsApp number (international format, no +): [01600929449]
- Messenger page username (for m.me link): [alphatechsbd]
- Email: [FILL: domain email if available, e.g. hello@yourdomain.com]
- Facebook: [https://www.facebook.com/alphatechsbd]
- Other socials: [FILL or none]
- Physical address: [do not show]
- Business hours: [24 hours]
## 6. HARD CONSTRAINTS
 
- NO login, user accounts, dashboard, payment system, or database. Static/SSG marketing site.
- NO fake reviews, client logos, stats, or lorem ipsum. Use `[PLACEHOLDER: ...]` for missing content.
- Reviews section renders ONLY if /data/testimonials.ts has real entries. Empty array = section hidden completely.
- Never copy code, text, images, or brand assets from reference sites.
- Do not use assets I did not provide. No stock-photo clients or fake team photos.
## 7. TECH STACK
 
- Next.js (latest stable, App Router), TypeScript, Tailwind CSS.
- Optional: Framer Motion for subtle animation (keep bundle small).
- Deploy target: Vercel.
- Contact form: Route Handler + Resend (free tier), env vars, include .env.example.
- Analytics: GA4 via next/script, with click events for WhatsApp, Messenger, email, form submit.
## 8. INFORMATION ARCHITECTURE
 
```
/                  Home
/services          Service list
/services/[slug]   One page per service (ai-reels, portfolio-website, ...)
/work              Portfolio / samples, filterable by service
/about
/contact
```
Leave /blog out for now, but structure must allow adding it later.
 
## 9. DATA-DRIVEN CONTENT
 
All content lives in typed data files. Adding a service must NOT require touching components.
 
- /data/services.ts: slug, title, shortDescription, longDescription, features[], processSteps[], priceRange (optional), faq[], whatsappMessage, ogImage, status ("live" | "coming-soon")
- /data/work.ts: title, serviceSlug, thumbnail, videoUrl/link, clientName (optional), result (optional)
- /data/testimonials.ts: start EMPTY. name, business, quote, optional image/screenshot
- /data/site.ts: brand name, phone, WhatsApp, Messenger username, email, social links, address (optional)
Adding one object to services.ts must automatically update the services page, nav, sitemap, and static params.
 
## 10. CONTACT & CONVERSION
 
- WhatsApp: `https://wa.me/<number>?text=<URL-encoded message>`. Each service page has its own pre-filled message so I know which service the lead wants.
- Messenger: `https://m.me/<page-username>`
- Email: mailto link plus the domain email shown as text.
- Floating WhatsApp button on mobile, sticky header CTA on desktop, CTA block at the bottom of every service page.
- Contact form: name, business name, service (dropdown from services.ts), budget range, message. Validation, honeypot spam protection, success/error states.
- Fire an analytics event on every contact click.
## 11. SEO REQUIREMENTS
 
- Unique title and meta description per page (Metadata API, generateMetadata for dynamic routes).
- Open Graph + Twitter cards, canonical URLs.
- app/sitemap.ts and app/robots.ts.
- JSON-LD: Organization, LocalBusiness (only if address given), Service, FAQPage (where FAQs exist), BreadcrumbList.
- One H1 per page, logical heading order, descriptive alt text.
- next/image (sizes, WebP/AVIF, lazy loading), next/font, 404 page.
- Target Lighthouse mobile 90+ for Performance, Accessibility, Best Practices, SEO. Report only scores you actually measured.
- Primary keywords to target: [FILL: e.g. "AI reels service Bangladesh", "portfolio website Dhaka"]
## 12. DESIGN DIRECTION
 
Analyze reference sites for layout, visual hierarchy, spacing, type scale, color usage, section rhythm, motion style, and card/button styles ONLY. Do not copy code, text, or images.
 
1. [FILL: https://www.sparkugc.com/?utm_source=chatgpt.com] -> what I like: [Hero Section,Footer]
2. [FILL: https://motionforgebd.com/store/global] -> what I like: [pricing, ]
3. [FILL: URL 3] -> what I like: [FILL, e.g. scroll animation]
What I do NOT want: [FILL, e.g. too many colors, heavy animation, cluttered layout]
 
Process: open each reference in the browser, take desktop and mobile screenshots. If a site cannot be opened, say so clearly and do not guess. Write a design analysis BEFORE any UI code. The final design must be inspired by, but clearly different from, the references.
 
Rules: mobile-first from 360px, WCAG AA contrast, visible focus states, respect prefers-reduced-motion. Dark/light toggle only if I ask.
 
## 13. PHASES (work one at a time, stop for approval after each)
 
1. Design analysis + design system + wireframe-level structure (DESIGN.md). No code.
2. Project setup, folder structure, Tailwind theme, layout, data files.
3. Home, services list, dynamic service pages.
4. Work, About, Contact pages + form API + analytics events.
5. SEO, performance, accessibility, Lighthouse report.
6. README + Vercel deployment + domain + email routing + Search Console steps.
## 14. DEFINITION OF DONE
 
- `npm run build` passes with zero TypeScript/ESLint errors.
- Every page works at 360px, 768px, 1280px.
- All contact links work and are tracked.
- No unmarked placeholder text.
- README explains setup, env vars, and how to add a service, work item, and testimonial.