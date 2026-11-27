import React from "react";
import Link from "next/link";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";
import { CheckCircle2, ArrowRight, MessageCircle } from "lucide-react";

export const metadata = {
  title: "Services | High-Impact AI Reels & Portfolio Websites",
  description:
    "Explore Alpha Techs digital services: AI Reels production, mobile-first portfolio websites, and AI automation solutions.",
};

export default function ServicesPage() {
  return (
    <div className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
        <span className="text-xs font-mono uppercase tracking-wider text-primary">
          Our Services
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Creative & Tech Solutions Built to Convert
        </h1>
        <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
          From viral social media video reels to lightning-fast portfolio websites,
          we provide direct, no-bloat digital services for ambitious businesses.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {services.map((service) => (
          <div
            key={service.slug}
            className="p-8 rounded-2xl bg-surface border border-border-subtle hover:border-border-accent transition-all flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-cyan-glow bg-cyan-glow/10 px-2.5 py-1 rounded-md border border-cyan-glow/20">
                  {service.deliveryTime}
                </span>
                {service.badge && (
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {service.badge}
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-2">{service.title}</h2>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {service.longDescription}
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                  What You Get:
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-text-secondary">
                  {service.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{feat.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-border-subtle mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center justify-center gap-1 text-sm font-semibold text-white hover:text-primary transition-colors"
              >
                <span>Learn More & Read FAQ</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              {service.status === "live" ? (
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsappNumber, service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-whatsapp text-white text-sm font-semibold shadow-glow-whatsapp hover:scale-[1.02] transition-transform"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Order on WhatsApp</span>
                </a>
              ) : (
                <span className="text-xs font-mono text-text-muted py-2 text-center sm:text-right">
                  Status: Coming Soon
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

