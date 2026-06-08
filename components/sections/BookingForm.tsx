"use client";

import { useTranslations, useLocale } from "next-intl";
import { useState, FormEvent } from "react";
import { MessageCircle, Mail } from "lucide-react";
import Button from "../ui/Button";
import {
  buildWhatsAppUrl,
  buildMailtoUrl,
  type BookingFormData,
} from "@/lib/booking";

const initialForm: BookingFormData = {
  name: "",
  phone: "",
  email: "",
  checkIn: "",
  checkOut: "",
  guests: "1",
  roomType: "standard",
  notes: "",
};

export default function BookingForm() {
  const t = useTranslations("contact.form");
  const locale = useLocale() as "ar" | "en";
  const [form, setForm] = useState<BookingFormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, boolean>>>({});

  const validate = () => {
    const newErrors: Partial<Record<keyof BookingFormData, boolean>> = {};
    if (!form.name.trim()) newErrors.name = true;
    if (!form.phone.trim()) newErrors.phone = true;
    if (!form.checkIn) newErrors.checkIn = true;
    if (!form.checkOut) newErrors.checkOut = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (method: "whatsapp" | "email") => (e: FormEvent | React.MouseEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const url =
      method === "whatsapp"
        ? buildWhatsAppUrl(form, locale)
        : buildMailtoUrl(form, locale);

    window.open(url, "_blank");
  };

  const update = (field: keyof BookingFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: false }));
    }
  };

  const inputClass = (field: keyof BookingFormData) =>
    `w-full min-h-12 rounded-lg border bg-white px-4 py-3 text-base outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 ${
      errors[field] ? "border-red-400" : "border-gray-200"
    }`;

  return (
    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-primary">
            {t("name")} *
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder={t("namePlaceholder")}
            className={inputClass("name")}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{t("required")}</p>
          )}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-primary">
            {t("phone")} *
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder={t("phonePlaceholder")}
            className={inputClass("phone")}
            dir="ltr"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-500">{t("required")}</p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-primary">
          {t("email")}
        </label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          placeholder={t("emailPlaceholder")}
          className={inputClass("email")}
          dir="ltr"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-primary">
            {t("checkIn")} *
          </label>
          <input
            type="date"
            value={form.checkIn}
            onChange={(e) => update("checkIn", e.target.value)}
            className={inputClass("checkIn")}
          />
          {errors.checkIn && (
            <p className="mt-1 text-sm text-red-500">{t("required")}</p>
          )}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-primary">
            {t("checkOut")} *
          </label>
          <input
            type="date"
            value={form.checkOut}
            onChange={(e) => update("checkOut", e.target.value)}
            className={inputClass("checkOut")}
          />
          {errors.checkOut && (
            <p className="mt-1 text-sm text-red-500">{t("required")}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-primary">
            {t("guests")}
          </label>
          <select
            value={form.guests}
            onChange={(e) => update("guests", e.target.value)}
            className={inputClass("guests")}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={String(n)}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-primary">
            {t("roomType")}
          </label>
          <select
            value={form.roomType}
            onChange={(e) => update("roomType", e.target.value)}
            className={inputClass("roomType")}
          >
            <option value="standard">
              {locale === "ar" ? "غرفة قياسية" : "Standard Room"}
            </option>
            <option value="deluxe">
              {locale === "ar" ? "غرفة ديلوكس" : "Deluxe Room"}
            </option>
            <option value="suite">
              {locale === "ar" ? "جناح فاخر" : "Luxury Suite"}
            </option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-primary">
          {t("notes")}
        </label>
        <textarea
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder={t("notesPlaceholder")}
          rows={4}
          className={`${inputClass("notes")} resize-none`}
        />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row">
        <Button
          onClick={handleSubmit("whatsapp")}
          variant="secondary"
          className="w-full gap-2"
        >
          <MessageCircle size={20} />
          {t("submitWhatsApp")}
        </Button>
        <Button
          onClick={handleSubmit("email")}
          variant="primary"
          className="w-full gap-2"
        >
          <Mail size={20} />
          {t("submitEmail")}
        </Button>
      </div>
    </form>
  );
}
