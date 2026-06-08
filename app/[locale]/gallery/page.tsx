import { getTranslations, setRequestLocale } from "next-intl/server";
import FadeIn from "@/components/animations/FadeIn";
import GalleryGrid from "@/components/sections/GalleryGrid";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "gallery" });
  return {
    title: `${t("pageTitle")} | The Park Hotel`,
    description: t("pageSubtitle"),
  };
}

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("gallery");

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
      <GalleryGrid />
    </>
  );
}
