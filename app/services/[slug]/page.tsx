import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";
import { CheckCircle2, MessageCircle, ArrowLeft, ArrowRight, HelpCircle } from "lucide-react";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | ${siteConfig.brandName}`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    service.whatsappMessage
  );

  return (
    <div className="py-12 md:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back link */}
      <div className="mb-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-text-secondary hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>
      </div>

      {/* Service Header */}
      <div className="space-y-4 mb-12">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono uppercase text-cyan-glow bg-cyan-glow/10 px-2.5 py-1 rounded-md border border-cyan-glow/20">
            {service.deliveryTime}
          </span>
          {service.badge && (
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              {service.badge}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          {service.title}
        </h1>

        <p className="text-base sm:text-xl text-text-secondary leading-relaxed max-w-3xl">
          {service.longDescription}
        </p>

        {service.status === "live" && (
          <div className="pt-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-whatsapp text-white text-sm font-semibold shadow-glow-whatsapp hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Order via WhatsApp ({siteConfig.whatsappNumber})</span>
            </a>
          </div>
        )}
      </div>

      {/* Deliverables Section */}
      <section className="mb-16">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
          What Is Included in this Service
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {service.features.map((feat, i) => (
            <div
              key={i}
              className="p-5 rounded-xl bg-surface border border-border-subtle space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <h3 className="text-sm font-semibold text-white">{feat.title}</h3>
              </div>
              <p className="text-xs text-text-secondary pl-6 leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Process Steps */}
      <section className="mb-16">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
          Step-by-Step Delivery Process
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {service.processSteps.map((step, i) => (
            <div
              key={i}
              className="p-5 rounded-xl bg-surface border border-border-subtle flex flex-col justify-between"
            >
              <span className="text-2xl font-black font-mono text-primary/30 mb-2">
                {step.step}
              </span>
              <div>
                <h3 className="text-sm font-bold text-white mb-1">{step.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      {service.faq.length > 0 && (
        <section className="mb-16">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-primary" />
            <span>Frequently Asked Questions</span>
          </h2>
          <div className="space-y-3">
            {service.faq.map((item, i) => (
              <div
                key={i}
                className="p-5 rounded-xl bg-surface border border-border-subtle space-y-2"
              >
                <h3 className="text-sm font-semibold text-white">{item.question}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Conversion Card */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-surface to-surface-elevated border border-border-accent text-center space-y-4">
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Ready to Start with {service.title}?
        </h3>
        <p className="text-sm text-text-secondary max-w-lg mx-auto">
          Message us on WhatsApp to discuss your project requirements, timeline, and pricing.
        </p>
        <div className="pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-whatsapp text-white text-sm font-semibold shadow-glow-whatsapp hover:scale-[1.02] transition-transform"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}

