import { getTranslations } from "next-intl/server";
import {
  Wifi,
  Coffee,
  Car,
  Waves,
  Wind,
  Baby,
  LucideIcon,
} from "lucide-react";
import FadeIn from "../animations/FadeIn";
import StaggerContainer, { StaggerItem } from "../animations/StaggerContainer";
import { amenities } from "@/lib/hotel-data";

const iconMap: Record<string, LucideIcon> = {
  Wifi,
  Coffee,
  Car,
  Waves,
  Wind,
  Baby,
};

export default async function AmenitiesSection() {
  const t = await getTranslations("amenities");

  return (
    <section className="bg-primary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeIn className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            {t("title")}
          </h2>
          <p className="text-lg text-white/70">{t("subtitle")}</p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {amenities.map((amenity) => {
            const Icon = iconMap[amenity.icon];
            return (
              <StaggerItem key={amenity.id}>
                <div className="flex flex-col items-center rounded-2xl bg-white/10 p-6 text-center backdrop-blur-sm transition-colors hover:bg-white/15">
                  <Icon size={32} className="mb-3 text-accent" />
                  <span className="text-sm font-medium text-white">
                    {t(amenity.id)}
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
