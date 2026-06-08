"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import FadeIn from "../animations/FadeIn";
import HotelImage from "../ui/HotelImage";
import { galleryImages } from "@/lib/hotel-data";

const categories = ["all", "exterior", "rooms", "food"] as const;

export default function GalleryGrid() {
  const t = useTranslations("gallery");
  const [filter, setFilter] = useState<string>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered =
    filter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter);

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeIn className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">
            {t("pageTitle")}
          </h2>
          <p className="text-lg text-warm-gray">{t("pageSubtitle")}</p>
        </FadeIn>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`min-h-12 rounded-full px-6 py-2 text-sm font-medium transition-colors ${
                filter === cat
                  ? "bg-primary text-white"
                  : "bg-white text-warm-gray hover:bg-primary/10"
              }`}
            >
              {t(cat)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((img, i) => (
            <motion.button
              key={img.id}
              onClick={() => setLightbox(i)}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl"
              whileHover={{ scale: 1.02 }}
              layout
            >
              <HotelImage
                src={img.src}
                alt={`${t(img.category)} ${img.id}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute end-4 top-4 flex min-h-12 min-w-12 items-center justify-center rounded-full bg-white/10 text-white"
              aria-label="Close"
            >
              <X size={28} />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative h-[70vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <HotelImage
                src={filtered[lightbox].src}
                alt="Gallery"
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
