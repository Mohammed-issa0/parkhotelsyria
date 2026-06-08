import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/sections/Hero";
import AboutSection from "@/components/sections/AboutSection";
import AmenitiesSection from "@/components/sections/AmenitiesSection";
import GalleryPreview from "@/components/sections/GalleryPreview";
import ReviewsSection from "@/components/sections/ReviewsSection";
import MapSection from "@/components/sections/MapSection";
import CTASection from "@/components/sections/CTASection";
import RoomsGrid from "@/components/sections/RoomsGrid";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <AboutSection />
      <AmenitiesSection />
      <RoomsGrid />
      <GalleryPreview />
      <ReviewsSection />
      <MapSection />
      <CTASection />
    </>
  );
}
