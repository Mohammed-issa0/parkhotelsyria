import { getTranslations } from "next-intl/server";
import { MapPin, Eye, HeartHandshake } from "lucide-react";
import FadeIn from "../animations/FadeIn";
import StaggerContainer, { StaggerItem } from "../animations/StaggerContainer";

export default async function AboutSection() {
  const t = await getTranslations("about");

  const features = [
    { icon: MapPin, title: t("locationTitle"), desc: t("locationDesc") },
    { icon: Eye, title: t("viewTitle"), desc: t("viewDesc") },
    { icon: HeartHandshake, title: t("serviceTitle"), desc: t("serviceDesc") },
  ];

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeIn className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">
            {t("title")}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-warm-gray">
            {t("subtitle")}
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mx-auto mb-16 max-w-3xl text-center text-base leading-relaxed text-warm-gray md:text-lg">
            {t("description")}
          </p>
        </FadeIn>

        <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <div className="rounded-2xl bg-cream p-8 text-center transition-shadow hover:shadow-lg">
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
  );
}
