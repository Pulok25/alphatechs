import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/utils";
import { ArrowRight, MessageCircle, Sparkles, CheckCircle2 } from "lucide-react";

export default function HomePage() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Alpha Techs, I would like to get a quote for my business."
  );

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 border-b border-border-subtle">
        {/* Ambient subtle glow background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 blur-[120px] pointer-events-none rounded-full" />
        <div className="absolute top-1/3 right-10 w-[350px] h-[250px] bg-cyan-glow/10 blur-[100px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Category Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-elevated border border-border-subtle text-xs text-primary font-mono tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-cyan-glow" />
                <span>AI-POWERED CREATIVE STUDIO • DHAKA, BD</span>
              </div>

              {/* Display H1 */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                High-Impact AI Reels &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-glow to-primary-light">
                  Modern Websites
                </span>{" "}
                That Grow Your Business
              </h1>

              {/* Sub-headline */}
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl">
                We empower Bangladeshi brands, e-commerce shops, and growing companies
                with scroll-stopping AI video reels and ultra-fast, mobile-first portfolio
                websites. Built to drive real leads directly to WhatsApp.
              </p>

              {/* Dual Action CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-cta hover:bg-cta-hover text-white text-base font-semibold shadow-glow-coral transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>Order on WhatsApp</span>
                </a>
                <Link
                  href="/work"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-elevated hover:bg-surface-hover border border-border-subtle text-white text-base font-medium transition-all"
                >
                  <span>View Our Work</span>
                  <ArrowRight className="w-4 h-4 text-text-muted" />
                </Link>
              </div>

              {/* Micro Trust Proof */}
              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-text-secondary font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-whatsapp" />
                  <span>Fast 24-48h Delivery</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>100% Mobile Optimized</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-glow" />
                  <span>Direct Creator Access</span>
                </div>
              </div>
            </div>

            {/* Right Preview Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-sm rounded-2xl bg-surface border border-border-subtle p-6 shadow-card space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
                  <span className="text-xs font-mono uppercase text-cyan-glow tracking-wider">
                    ⚡ Live Services
                  </span>
                  <span className="text-xs font-mono text-whatsapp bg-whatsapp/10 px-2 py-0.5 rounded-full border border-whatsapp/20">
                    24h Dispatch
                  </span>
                </div>

                {/* Service Quick Card 1 */}
                <div className="p-4 rounded-xl bg-surface-elevated border border-border-subtle hover:border-border-accent transition-colors">
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="text-sm font-semibold text-white">AI Reels Production</h3>
                    <span className="text-xs font-mono text-primary font-bold">From 24h</span>
                  </div>
                  <p className="text-xs text-text-secondary">
                    Voiceover, kinetic captions, viral hook & full 1080p vertical video.
                  </p>
                </div>

                {/* Service Quick Card 2 */}
                <div className="p-4 rounded-xl bg-surface-elevated border border-border-subtle hover:border-border-accent transition-colors">
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="text-sm font-semibold text-white">Portfolio Websites</h3>
                    <span className="text-xs font-mono text-primary font-bold">Fast Delivery</span>
                  </div>
                  <p className="text-xs text-text-secondary">
                    Mobile-first design, WhatsApp lead button & custom domain setup.
                  </p>
                </div>

                <div className="pt-2 text-center">
                  <Link
                    href="/services"
                    className="text-xs text-primary hover:text-primary-light font-medium inline-flex items-center gap-1"
                  >
                    Explore all services & deliverables
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono uppercase tracking-wider text-primary">
            Curated Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Engineered for High Conversion
          </h2>
          <p className="text-sm sm:text-base text-text-secondary">
            Select a service to view deliverables, timeline, and direct WhatsApp quote packages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.slug}
              className="flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-surface border border-border-subtle hover:border-border-accent hover:shadow-card transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-text-muted">
                    {service.deliveryTime}
                  </span>
                  {service.badge && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white">{service.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {service.shortDescription}
                </p>

                <ul className="space-y-2 pt-2 text-xs text-text-secondary">
                  {service.features.slice(0, 3).map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{feat.title}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-border-subtle mt-6 flex items-center justify-between">
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm font-semibold text-white hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  View Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {service.status === "live" ? (
                  <a
                    href={buildWhatsAppUrl(siteConfig.whatsappNumber, service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold px-3 py-1.5 rounded-full bg-whatsapp/10 hover:bg-whatsapp text-whatsapp hover:text-white border border-whatsapp/20 transition-all inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                ) : (
                  <span className="text-xs text-text-muted font-mono">Coming Soon</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

