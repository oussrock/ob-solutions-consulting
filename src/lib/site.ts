/**
 * Small switches the owner can flip without touching page code.
 */

/**
 * Online booking link (Cal.com, Calendly, Microsoft Bookings...).
 * Set NEXT_PUBLIC_BOOKING_URL in Vercel. While empty, every "Book a call"
 * button opens the contact form instead.
 */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL ?? "";

/**
 * Headshot shown on Home and About. Put the file in /public and set the path
 * here, e.g. "/headshot.jpg". While null, the "OB" monogram is shown.
 */
export const HEADSHOT_SRC: string | null = null;

/**
 * Real client quotes only. Each entry shows once added; the section stays
 * hidden while the list is empty. Never add a quote that was not given.
 */
export type Testimonial = {
  quote: { en: string; fr: string };
  name: string;
  role: { en: string; fr: string };
  company: string;
};
export const TESTIMONIALS: Testimonial[] = [];
