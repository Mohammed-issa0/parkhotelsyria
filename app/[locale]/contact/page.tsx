import { getTranslations, setRequestLocale } from "next-intl/server";
import { MapPin, Phone, Mail, Globe, Clock } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import BookingForm from "@/components/sections/BookingForm";
import MapSection from "@/components/sections/MapSection";
import { hotelInfo } from "@/lib/hotel-data";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return {
    title: `${t("pageTitle")} | The Park Hotel`,
    description: t("pageSubtitle"),
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const loc = locale as "ar" | "en";

  const contactItems = [
    { icon: MapPin, label: t("address"), value: hotelInfo.address[loc] },
    { icon: Phone, label: t("phone"), value: hotelInfo.phone, href: `tel:${hotelInfo.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: t("email"), value: hotelInfo.email, href: `mailto:${hotelInfo.email}` },
    { icon: Globe, label: t("website"), value: hotelInfo.website, href: `https://${hotelInfo.website}` },
    { icon: Clock, label: t("hours"), value: t("hours") },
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
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2 md:px-6">
          <FadeIn>
            <h2 className="mb-8 text-2xl font-bold text-primary">
              {t("title")}
            </h2>
            <ul className="space-y-6">
              {contactItems.map((item) => (
                <li key={item.label} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <item.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-warm-gray">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-primary hover:text-accent"
                        dir={item.icon === Phone ? "ltr" : undefined}
                        target={item.icon === Globe ? "_blank" : undefined}
                        rel={item.icon === Globe ? "noopener noreferrer" : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-primary">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="rounded-2xl bg-white p-6 shadow-lg md:p-8">
              <BookingForm />
            </div>
          </FadeIn>
        </div>
      </section>

      <MapSection />
    </>
  );
}
