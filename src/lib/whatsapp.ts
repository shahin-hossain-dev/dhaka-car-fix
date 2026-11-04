import { SITE } from "@/lib/constants/site";
import type { BookingInput } from "@/schemas/booking";

/** Builds a wa.me link pre-filled with the booking details. */
export function buildBookingWhatsAppLink(data: BookingInput): string {
  const lines = [
    "New Booking Request",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email && `Email: ${data.email}`,
    `Car: ${data.carMakeModel}`,
    `Service: ${data.service}`,
    `Preferred Date: ${data.preferredDate}`,
    data.message && `Message: ${data.message}`,
  ].filter(Boolean);

  return `${SITE.contact.whatsappHref}?text=${encodeURIComponent(lines.join("\n"))}`;
}
