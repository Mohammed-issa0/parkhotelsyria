import { getTranslations, setRequestLocale } from "next-intl/server";
import { MapPin, Eye, HeartHandshake, Star } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import StaggerContainer, { StaggerItem } from "@/components/animations/StaggerContainer";
import AmenitiesSection from "@/components/sections/AmenitiesSection";
import { hotelInfo } from "@/lib/hotel-data";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return {
    title: `${t("pageTitle")} | The Park Hotel`,
    description: t("story1"),
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  const features = [
    { icon: MapPin, title: t("locationTitle"), desc: t("locationDesc") },
    { icon: Eye, title: t("viewTitle"), desc: t("viewDesc") },
    { icon: HeartHandshake, title: t("serviceTitle"), desc: t("serviceDesc") },
  ];

  return (
    <>
      <section className="bg-primary pt-32 pb-16 text-white md:pt-40">
        <div className="mx-auto max-w-7xl px-4 text-center md:px-6">
          <FadeIn>
            <h1 className="mb-4 text-3xl font-bold md:text-5xl">
              {t("pageTitle")}
            </h1>
            <p className="text-lg text-white/80">{t("pageSubtitle")}</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <FadeIn>
            <div className="mb-8 flex items-center justify-center gap-2">
              {Array.from({ length: hotelInfo.stars }).map((_, i) => (
                <Star key={i} size={24} className="fill-accent text-accent" />
              ))}
              <span className="text-warm-gray">
                {hotelInfo.rating} · {hotelInfo.reviewCount}
              </span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="mb-6 text-lg leading-relaxed text-warm-gray">
              {t("story1")}
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="mb-6 text-lg leading-relaxed text-warm-gray">
              {t("story2")}
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="text-lg leading-relaxed text-warm-gray">
              {t("story3")}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <StaggerItem key={feature.title}>
                <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <feature.icon size={28} className="text-primary" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-warm-gray">{feature.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <AmenitiesSection />
    </>
  );
}
