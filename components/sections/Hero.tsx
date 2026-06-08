"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";
import Button from "../ui/Button";
import HotelImage from "../ui/HotelImage";
import { hotelInfo, heroImage } from "@/lib/hotel-data";

export default function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const basePath = `/${locale}`;

  return (
    <section ref={ref} className="relative flex min-h-[70vh] items-center overflow-hidden md:min-h-screen">
      <div className="absolute inset-0">
        {prefersReducedMotion ? (
          <HotelImage
            src={heroImage.src}
            alt={hotelInfo.name[locale as "ar" | "en"]}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        ) : (
          <motion.div className="absolute inset-0" style={{ y }}>
            <HotelImage
              src={heroImage.src}
              alt={hotelInfo.name[locale as "ar" | "en"]}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/70 via-primary-dark/50 to-primary-dark/80" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-32 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent md:text-base">
            {t("welcome")}
          </p>
          <h1 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            {hotelInfo.name[locale as "ar" | "en"]}
          </h1>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            {t("subtitle")}
          </p>

          <div className="mb-8 flex items-center gap-3">
            <div className="flex items-center gap-1">
              {Array.from({ length: hotelInfo.stars }).map((_, i) => (
                <Star key={i} size={18} className="fill-accent text-accent" />
              ))}
            </div>
            <span className="text-white/80">
              {hotelInfo.rating} {t("rating")} · {hotelInfo.reviewCount}{" "}
              {t("reviews")}
            </span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href={`${basePath}/contact`} variant="primary" className="w-full sm:w-auto">
              {t("bookNow")}
            </Button>
            <Button href={`${basePath}/rooms`} variant="outline" className="w-full sm:w-auto">
              {t("explore")}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
