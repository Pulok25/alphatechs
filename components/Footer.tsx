import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { buildWhatsAppUrl, buildMessengerUrl } from "@/lib/utils";
import { MessageCircle, Mail, Clock, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const generalWhatsAppUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Alpha Techs, I would like to get more information about your services."
  );
  const messengerUrl = buildMessengerUrl(siteConfig.messengerUsername);

  return (
    <footer className="w-full bg-[#05080F] border-t border-border-subtle text-text-secondary pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-border-subtle">
          {/* Brand Info & Mission (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold text-white">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-cyan-glow flex items-center justify-center text-white font-black text-base shadow-glow-blue">
                α
              </span>
              <span>
                Alpha <span className="text-primary">Techs</span>
              </span>
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>
            <div className="flex flex-col gap-2 pt-2 text-xs text-text-muted">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{siteConfig.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-whatsapp" />
                <span>Business Hours: {siteConfig.businessHours}</span>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    <span>{service.title}</span>
                    {service.status === "coming-soon" ? (
                      <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-surface-elevated text-cyan-glow border border-border-subtle">
                        Soon
                      </span>
                    ) : (
                      <ArrowUpRight className="w-3 h-3 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
            <ul className="space-y-2 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels Column */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Instant Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-text-secondary hover:text-whatsapp transition-colors group"
                >
                  <MessageCircle className="w-4 h-4 text-whatsapp" />
                  <span>WhatsApp: {siteConfig.whatsappNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-text-secondary hover:text-messenger transition-colors"
                >
                  <span className="w-4 h-4 rounded-full bg-messenger flex items-center justify-center text-white text-[10px] font-bold">
                    ⚡
                  </span>
                  <span>m.me/{siteConfig.messengerUsername}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-text-secondary hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-text-secondary hover:text-white transition-colors"
                >
                  <span className="w-4 h-4 rounded bg-[#1877F2] flex items-center justify-center text-white text-[10px] font-bold">
                    f
                  </span>
                  <span>Facebook Page</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-text-muted gap-4">
          <p>© {currentYear} {siteConfig.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Built for Speed & High Mobile Performance</span>
            <span>•</span>
            <span className="text-whatsapp">24/7 WhatsApp Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

