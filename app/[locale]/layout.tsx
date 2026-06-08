import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Cairo, Inter } from "next/font/google";
import { routing } from "@/i18n/routing";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { hotelInfo, PRIMARY_IMAGE } from "@/lib/hotel-data";
import "../globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    title: t("title"),
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      locale: locale === "ar" ? "ar_SY" : "en_US",
      type: "website",
      siteName: hotelInfo.name[locale as "ar" | "en"],
      images: [{ url: PRIMARY_IMAGE, width: 1200, height: 630, alt: hotelInfo.name[locale as "ar" | "en"] }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ar: "/ar",
        en: "/en",
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "ar" | "en")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const isRtl = locale === "ar";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: hotelInfo.name[locale as "ar" | "en"],
    description:
      locale === "ar"
        ? "فندق 3 نجوم في حلب بموقع مميز أمام الحديقة العامة"
        : "3-star hotel in Aleppo with prime location facing the public park",
    url: `https://parkhotelsyria.com/${locale}`,
    telephone: hotelInfo.phone,
    email: hotelInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: hotelInfo.address[locale as "ar" | "en"],
      addressLocality: "Aleppo",
      addressCountry: "SY",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: hotelInfo.coordinates.lat,
      longitude: hotelInfo.coordinates.lng,
    },
    starRating: {
      "@type": "Rating",
      ratingValue: hotelInfo.stars,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: hotelInfo.rating,
      reviewCount: hotelInfo.reviewCount,
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Breakfast", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Swimming Pool", value: true },
    ],
  };

  const htmlClass = isRtl ? "rtl-enabled" : undefined;
  const bodyClass = isRtl
    ? `${cairo.variable} ${cairo.className}`
    : `${inter.variable} ${inter.className}`;

  return (
    <html
      lang={locale}
      dir={isRtl ? "rtl" : "ltr"}
      className={htmlClass}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={bodyClass} suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
