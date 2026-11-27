import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { workItems } from "@/data/work";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";
import { ArrowLeft, ExternalLink, MessageCircle } from "lucide-react";

interface WorkDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return workItems.map((item) => ({
    id: item.id,
  }));
}

export async function generateMetadata({ params }: WorkDetailPageProps) {
  const { id } = await params;
  const item = workItems.find((w) => w.id === id);
  if (!item) return { title: "Work Not Found" };

  return {
    title: `${item.title} | ${siteConfig.brandName}`,
    description: item.result ?? `${item.title} by ${siteConfig.brandName}`,
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { id } = await params;
  const item = workItems.find((w) => w.id === id);

  if (!item) {
    notFound();
  }

  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hi Alpha Techs, I saw "${item.title}" in your portfolio and would like something similar.`
  );

  return (
    <div className="py-12 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-text-secondary hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Work</span>
        </Link>
      </div>

      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-2.5 py-1 rounded-md bg-surface-elevated text-xs font-mono text-cyan-glow border border-border-subtle uppercase">
            {item.serviceSlug === "ai-reels" ? "AI Reel" : "Website"}
          </span>
          {item.clientName && (
            <span className="text-xs text-text-secondary">
              Client: <span className="text-white font-medium">{item.clientName}</span>
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {item.title}
        </h1>

        {item.result && (
          <p className="text-base text-text-secondary leading-relaxed">
            {item.result}
          </p>
        )}

        {/* Media Cards */}
        {item.videos && item.videos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {item.videos.map((video, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-surface border border-border-subtle overflow-hidden shadow-card"
              >
                <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-cyan-glow">
                    Video {idx + 1}
                  </span>
                  <span className="text-xs font-mono text-text-muted">MP4 • HD</span>
                </div>
                <div className="w-full bg-black">
                  <video
                    src={video.url}
                    poster={item.thumbnail}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-auto block"
                  />
                </div>
                <div className="px-6 py-4 flex items-center justify-between text-xs text-text-secondary">
                  <span className="font-medium text-white">{video.title}</span>
                </div>
              </div>
            ))}
          </div>
        ) : item.videoUrl ? (
          <div className="rounded-2xl bg-surface border border-border-subtle overflow-hidden shadow-card">
            <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-glow">
                Video Preview
              </span>
              <span className="text-xs font-mono text-text-muted">MP4 • HD</span>
            </div>
            <div className="w-full bg-black">
              <video
                src={item.videoUrl}
                poster={item.thumbnail}
                controls
                playsInline
                preload="metadata"
                className="w-full h-auto block"
              />
            </div>
            <div className="px-6 py-4 flex items-center justify-between text-xs text-text-secondary">
              <span>{item.title}</span>
            </div>
          </div>
        ) : (
          <div className="relative aspect-[16/10] w-full rounded-2xl bg-surface-elevated overflow-hidden border border-border-subtle">
            <Image
              src={item.thumbnail}
              alt={item.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {item.tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-md text-xs font-mono bg-surface text-text-secondary border border-border-subtle"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="pt-6 border-t border-border-subtle flex flex-wrap items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-whatsapp text-white text-sm font-semibold shadow-glow-whatsapp hover:scale-[1.02] transition-transform"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Order Similar Work</span>
          </a>

          {item.demoUrl && (
            <Link
              href={item.demoUrl}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface-elevated hover:bg-surface-hover border border-border-subtle text-sm font-medium text-white transition-colors"
            >
              <span>View Live Demo</span>
              <ExternalLink className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
