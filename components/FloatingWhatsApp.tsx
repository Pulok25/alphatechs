"use client";

import React from "react";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Alpha Techs, I have a quick question about your services."
  );

  return (
    <aside
      aria-label="Instant WhatsApp Contact"
      className="fixed bottom-5 right-5 z-50 flex items-center group"
    >
      {/* Desktop subtle tooltip pill */}
      <span className="hidden sm:inline-block mr-3 px-3 py-1.5 rounded-full bg-surface-elevated/90 backdrop-blur-md border border-border-subtle text-xs text-text-primary shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        Chat with us on WhatsApp
      </span>

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Alpha Techs on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-whatsapp text-white shadow-glow-whatsapp transition-transform duration-200 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-whatsapp/40"
      >
        {/* Soft pulse animation ring */}
        <span className="absolute -inset-1 rounded-full bg-whatsapp opacity-30 animate-ping pointer-events-none" />

        <MessageCircle className="w-7 h-7 fill-white" />
      </a>
    </aside>
  );
}

