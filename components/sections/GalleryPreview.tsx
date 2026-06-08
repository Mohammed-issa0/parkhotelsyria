"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import FadeIn from "../animations/FadeIn";
import HotelImage from "../ui/HotelImage";
import { galleryImages } from "@/lib/hotel-data";

export default function GalleryPreview() {
  const t = useTranslations("gallery");
  const locale = useLocale();
  const preview = galleryImages.slice(0, 6);
  const basePath = `/${locale}`;

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeIn className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">
              {t("title")}
            </h2>
            <p className="text-lg text-warm-gray">{t("subtitle")}</p>
          </div>
          <Link
            href={`${basePath}/gallery`}
            className="font-semibold text-primary transition-colors hover:text-accent"
          >
            {t("all")} →
          </Link>
        </FadeIn>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {preview.map((img, i) => (
            <motion.div
              key={img.id}
              className={`relative overflow-hidden rounded-2xl ${
                i === 0
                  ? "col-span-2 row-span-2 aspect-[4/3] md:col-span-2 md:row-span-2"
                  : "aspect-square"
              }`}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <HotelImage
                src={img.src}
                alt={`Gallery ${img.id}`}
                fill
                className="object-cover transition-transform duration-500 hover:scale-110"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
