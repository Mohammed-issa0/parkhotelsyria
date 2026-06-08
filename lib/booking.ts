import { hotelInfo } from "./hotel-data";

export type BookingFormData = {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  roomType: string;
  notes: string;
};

export function buildBookingMessage(
  data: BookingFormData,
  locale: "ar" | "en"
): string {
  const isAr = locale === "ar";

  const lines = isAr
    ? [
        "🏨 *طلب حجز - فندق الحديقة*",
        "",
        `👤 الاسم: ${data.name}`,
        `📞 الهاتف: ${data.phone}`,
        `📧 البريد: ${data.email || "—"}`,
        `📅 الوصول: ${data.checkIn}`,
        `📅 المغادرة: ${data.checkOut}`,
        `👥 عدد الضيوف: ${data.guests}`,
        `🛏️ نوع الغرفة: ${data.roomType}`,
        data.notes ? `📝 ملاحظات: ${data.notes}` : "",
      ]
    : [
        "🏨 *Booking Request - The Park Hotel*",
        "",
        `👤 Name: ${data.name}`,
        `📞 Phone: ${data.phone}`,
        `📧 Email: ${data.email || "—"}`,
        `📅 Check-in: ${data.checkIn}`,
        `📅 Check-out: ${data.checkOut}`,
        `👥 Guests: ${data.guests}`,
        `🛏️ Room type: ${data.roomType}`,
        data.notes ? `📝 Notes: ${data.notes}` : "",
      ];

  return lines.filter(Boolean).join("\n");
}

export function buildWhatsAppUrl(data: BookingFormData, locale: "ar" | "en") {
  const message = buildBookingMessage(data, locale);
  return `https://wa.me/${hotelInfo.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(data: BookingFormData, locale: "ar" | "en") {
  const subject =
    locale === "ar"
      ? "طلب حجز - فندق الحديقة"
      : "Booking Request - The Park Hotel";
  const body = buildBookingMessage(data, locale);
  return `mailto:${hotelInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
