import { getTranslations, setRequestLocale } from "next-intl/server";
import FadeIn from "@/components/animations/FadeIn";
import RoomsGrid from "@/components/sections/RoomsGrid";
import CTASection from "@/components/sections/CTASection";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "rooms" });
  return {
    title: `${t("pageTitle")} | The Park Hotel`,
    description: t("pageSubtitle"),
  };
}

export default async function RoomsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("rooms");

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
      <RoomsGrid />
      <CTASection />
    </>
  );
}
