export interface Testimonial {
  id: string;
  name: string;
  business: string;
  quote: string;
  rating?: number;
  image?: string;
}

/**
 * Testimonials array is intentionally kept EMPTY per BRIEF.md constraints:
 * "Reviews section renders ONLY if /data/testimonials.ts has real entries.
 * Empty array = section hidden completely."
 */
export const testimonials: Testimonial[] = [];

