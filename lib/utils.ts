import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Builds a direct wa.me link with URL-encoded pre-filled message.
 * Formats Bangladeshi numbers properly with the 880 country code.
 */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, "");
  const formattedPhone = cleanPhone.startsWith("0") ? `88${cleanPhone}` : cleanPhone;
  return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a direct m.me link for Facebook Messenger.
 */
export function buildMessengerUrl(username: string): string {
  return `https://m.me/${username}`;
}

