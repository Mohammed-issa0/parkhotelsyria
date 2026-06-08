import { getTranslations, getLocale } from "next-intl/server";
import FadeIn from "../animations/FadeIn";
import Button from "../ui/Button";

export default async function CTASection() {
  const t = await getTranslations("cta");
  const locale = await getLocale();

  return (
    <section className="relative overflow-hidden bg-primary py-20 md:py-28">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -end-20 -top-20 h-80 w-80 rounded-full bg-accent" />
        <div className="absolute -bottom-20 -start-20 h-60 w-60 rounded-full bg-accent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 text-center md:px-6">
        <FadeIn>
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            {t("title")}
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-lg text-white/80">
            {t("subtitle")}
          </p>
          <Button
            href={`/${locale}/contact`}
            variant="primary"
            className="mx-auto"
          >
            {t("button")}
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
