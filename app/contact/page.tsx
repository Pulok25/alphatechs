import React from "react";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl, buildMessengerUrl } from "@/lib/utils";
import { MessageCircle, Mail, Clock, MapPin, Send } from "lucide-react";

export const metadata = {
  title: "Contact Us | Alpha Techs",
  description:
    "Get in touch with Alpha Techs via WhatsApp, Messenger, or email for AI Reels and Website development inquiries.",
};

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Alpha Techs, I would like to discuss a project with you."
  );
  const messengerUrl = buildMessengerUrl(siteConfig.messengerUsername);

  return (
    <div className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
        <span className="text-xs font-mono uppercase tracking-wider text-primary">
          Get In Touch
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Let’s Build Something Great
        </h1>
        <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
          The fastest way to reach us is WhatsApp. You can also chat on Messenger or leave a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Instant Channels */}
        <div className="lg:col-span-5 space-y-4">
          {/* WhatsApp Card */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-2xl bg-surface border border-border-subtle hover:border-whatsapp/50 transition-all flex items-start gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-whatsapp/10 flex items-center justify-center text-whatsapp shrink-0 group-hover:bg-whatsapp group-hover:text-white transition-colors">
              <MessageCircle className="w-6 h-6 fill-current" />
            </div>
            <div>
              <span className="text-xs font-mono text-whatsapp uppercase tracking-wider">
                Fastest Response
              </span>
              <h2 className="text-base font-bold text-white mt-0.5">WhatsApp Direct</h2>
              <p className="text-xs text-text-secondary mt-1">
                Number: {siteConfig.whatsappNumber}
              </p>
              <span className="text-xs font-semibold text-whatsapp mt-2 inline-block">
                Start WhatsApp Chat ➔
              </span>
            </div>
          </a>

          {/* Messenger Card */}
          <a
            href={messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-2xl bg-surface border border-border-subtle hover:border-messenger/50 transition-all flex items-start gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-messenger/10 flex items-center justify-center text-messenger shrink-0 group-hover:bg-messenger group-hover:text-white transition-colors">
              <span className="text-xl font-bold">⚡</span>
            </div>
            <div>
              <span className="text-xs font-mono text-messenger uppercase tracking-wider">
                Facebook Chat
              </span>
              <h2 className="text-base font-bold text-white mt-0.5">Messenger Page</h2>
              <p className="text-xs text-text-secondary mt-1">
                m.me/{siteConfig.messengerUsername}
              </p>
              <span className="text-xs font-semibold text-messenger mt-2 inline-block">
                Open Messenger ➔
              </span>
            </div>
          </a>

          {/* Email Card */}
          <div className="p-6 rounded-2xl bg-surface border border-border-subtle flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
                Email
              </span>
              <h2 className="text-base font-bold text-white mt-0.5">Direct Inbox</h2>
              <p className="text-xs text-text-secondary mt-1">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>

          {/* Operating Info */}
          <div className="p-5 rounded-2xl bg-surface-elevated border border-border-subtle text-xs text-text-secondary space-y-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-whatsapp" />
              <span>Business Hours: {siteConfig.businessHours}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Location: {siteConfig.location}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Inquiry Form Placeholder (Ready for Phase 4 Route Handler) */}
        <div className="lg:col-span-7 p-8 rounded-2xl bg-surface border border-border-subtle space-y-6">
          <div>
            <h2 className="text-xl font-bold text-white">Send Us a Project Message</h2>
            <p className="text-xs text-text-secondary mt-1">
              Fill out the details below and we will get back to you within a few hours.
            </p>
          </div>

          <form className="space-y-4">
            {/* Honeypot field for spam prevention */}
            <input type="text" name="_hp" className="hidden" tabIndex={-1} autoComplete="off" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-text-secondary">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tanvir Ahmed"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-elevated border border-border-subtle text-sm text-white placeholder:text-text-muted focus:outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-text-secondary">Business / Brand Name</label>
                <input
                  type="text"
                  placeholder="e.g. Dhaka Closet"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-elevated border border-border-subtle text-sm text-white placeholder:text-text-muted focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-text-secondary">Service of Interest *</label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-surface-elevated border border-border-subtle text-sm text-white focus:outline-none focus:border-primary">
                <option value="ai-reels">AI Reels Service</option>
                <option value="portfolio-website">Portfolio Website Service</option>
                <option value="both">Both Services</option>
                <option value="other">Other / Custom Inquiry</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-text-secondary">Your Message *</label>
              <textarea
                rows={4}
                required
                placeholder="Tell us what you would like to create or achieve..."
                className="w-full px-4 py-2.5 rounded-xl bg-surface-elevated border border-border-subtle text-sm text-white placeholder:text-text-muted focus:outline-none focus:border-primary resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-all shadow-glow-blue"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

