import React from "react";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl, buildMessengerUrl } from "@/lib/utils";
import { CheckCircle2, MessageCircle, MapPin, Clock, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "About Us | Alpha Techs",
  description:
    "Learn about Alpha Techs: our mission, values, and direct creative tech services based in Dhaka, Bangladesh.",
};

export default function AboutPage() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Alpha Techs, I would like to learn more about your story and team."
  );
  const messengerUrl = buildMessengerUrl(siteConfig.messengerUsername);

  return (
    <div className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="space-y-4 mb-14 text-center">
        <span className="text-xs font-mono uppercase tracking-wider text-primary">
          About Alpha Techs
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Empowering Brands with Next-Gen AI & Web Tech
        </h1>
        <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
          We combine cutting-edge AI video generation with fast, accessible web engineering
          tailored for growing businesses in Bangladesh and beyond.
        </p>
      </div>

      {/* Brand Story */}
      <section className="p-8 rounded-2xl bg-surface border border-border-subtle space-y-4 mb-12">
        <h2 className="text-xl font-bold text-white">Why Alpha Techs Exists</h2>
        <p className="text-sm text-text-secondary leading-relaxed">
          Traditional agency production is often slow, expensive, and loaded with unnecessary
          layers. Alpha Techs was founded in Dhaka to provide a direct, modern alternative:
          high-velocity AI reels and clean portfolio websites that get businesses up and running
          fast.
        </p>
        <p className="text-sm text-text-secondary leading-relaxed">
          We leverage the latest AI scripting, natural voiceovers, and modern frontend tools
          like Next.js to deliver quality work in days rather than months.
        </p>
      </section>

      {/* Values & Principles */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="p-6 rounded-2xl bg-surface border border-border-subtle space-y-2">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Speed Without Bloat</h3>
          <p className="text-xs text-text-secondary leading-relaxed">
            Fast 24–48h delivery on reels and 3–5 days on websites so you never miss a market opportunity.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface border border-border-subtle space-y-2">
          <div className="w-9 h-9 rounded-lg bg-whatsapp/10 flex items-center justify-center text-whatsapp mb-3">
            <MessageCircle className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Direct Communication</h3>
          <p className="text-xs text-text-secondary leading-relaxed">
            No endless tickets or account managers. Chat directly via WhatsApp and Messenger.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface border border-border-subtle space-y-2">
          <div className="w-9 h-9 rounded-lg bg-cyan-glow/10 flex items-center justify-center text-cyan-glow mb-3">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Honest & Authentic</h3>
          <p className="text-xs text-text-secondary leading-relaxed">
            Zero fake reviews, zero bloated promises. Every deliverable is engineered to perform.
          </p>
        </div>
      </section>

      {/* Quick Details Card */}
      <div className="p-6 rounded-2xl bg-surface-elevated border border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-secondary">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary" />
          <span>Location: {siteConfig.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-whatsapp" />
          <span>Availability: {siteConfig.businessHours}</span>
        </div>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold px-4 py-2 rounded-full bg-whatsapp text-white hover:scale-[1.02] transition-transform"
        >
          Message on WhatsApp
        </a>
      </div>
    </div>
  );
}

