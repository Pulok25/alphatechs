import React from "react";
import Image from "next/image";
import Link from "next/link";
import { workItems } from "@/data/work";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";
import { MessageCircle, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Work & Portfolio | Alpha Techs",
  description:
    "Explore authentic work samples and prototypes from Alpha Techs, including AI reels and modern portfolio websites.",
};

export default function WorkPage() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Alpha Techs, I saw your work portfolio and would like to build something similar."
  );

  return (
    <div className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
        <span className="text-xs font-mono uppercase tracking-wider text-primary">
          Portfolio & Work
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Real Creative. Built for Impact.
        </h1>
        <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
          Samples of AI reels and website architectures designed for high retention and speed.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {workItems.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-surface border border-border-subtle overflow-hidden hover:border-border-accent transition-all group flex flex-col justify-between"
          >
            <div>
              {/* Media Container */}
              <div className="relative aspect-[16/10] bg-surface-elevated overflow-hidden border-b border-border-subtle">
                {item.videoUrl ? (
                  <video
                    src={item.videoUrl}
                    poster={item.thumbnail}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-canvas/80 backdrop-blur-md text-[11px] font-mono text-cyan-glow border border-border-subtle uppercase pointer-events-none">
                  {item.serviceSlug === "ai-reels" ? "AI Reel" : "Website"}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 space-y-3">
                <Link href={`/work/${item.id}`} className="block">
                  <h2 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                    {item.title}
                  </h2>
                </Link>
                {item.result && (
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {item.result}
                  </p>
                )}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-elevated text-text-muted border border-border-subtle"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="p-6 pt-4 border-t border-border-subtle/50 mt-4 flex items-center justify-between">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-whatsapp hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Want work like this?</span>
              </a>
              <Link
                href={`/work/${item.id}`}
                className="text-xs text-text-secondary hover:text-white font-mono inline-flex items-center gap-1 transition-colors"
              >
                <span>View</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

