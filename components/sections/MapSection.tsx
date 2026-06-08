import { getTranslations } from "next-intl/server";
import FadeIn from "../animations/FadeIn";
import { hotelInfo } from "@/lib/hotel-data";

export default async function MapSection() {
  const t = await getTranslations("contact");
  const { lat, lng } = hotelInfo.coordinates;
  const mapSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;

  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeIn className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            {t("mapTitle")}
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <iframe
              src={mapSrc}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t("mapTitle")}
              className="h-64 w-full md:h-[450px]"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
