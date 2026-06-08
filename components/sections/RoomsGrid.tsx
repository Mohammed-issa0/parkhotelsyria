"use client";

import { useTranslations, useLocale } from "next-intl";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import FadeIn from "../animations/FadeIn";
import StaggerContainer, { StaggerItem } from "../animations/StaggerContainer";
import HotelImage from "../ui/HotelImage";
import Button from "../ui/Button";
import { rooms } from "@/lib/hotel-data";

export default function RoomsGrid() {
  const t = useTranslations("rooms");
  const locale = useLocale();
  const basePath = `/${locale}`;

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeIn className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">
            {t("title")}
          </h2>
          <p className="text-lg text-warm-gray">{t("subtitle")}</p>
        </FadeIn>

        <StaggerContainer className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => {
            const features = t.raw(`${room.id}.features`) as string[];
            return (
              <StaggerItem key={room.id}>
                <motion.div
                  className="overflow-hidden rounded-2xl bg-white shadow-lg"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative aspect-[4/3]">
                    <HotelImage
                      src={room.image}
                      alt={t(`${room.id}.name`)}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 text-xl font-bold text-primary">
                      {t(`${room.id}.name`)}
                    </h3>
                    <p className="mb-4 text-warm-gray">{t(`${room.id}.desc`)}</p>
                    <ul className="mb-6 space-y-2">
                      {features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm text-warm-gray"
                        >
                          <Check size={16} className="shrink-0 text-accent" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      href={`${basePath}/contact`}
                      variant="secondary"
                      className="w-full"
                    >
                      {t("bookRoom")}
                    </Button>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
