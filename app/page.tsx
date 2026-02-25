import { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import OurStory from "@/components/OurStory";
import FeaturedMenu from "@/components/FeaturedMenu";
import TestimonialsSection from "@/components/TestimonialsSection";
import InstagramPreview from "@/components/InstagramPreview";
import LocationSection from "@/components/LocationSection";

export const metadata: Metadata = {
  title: "lumiere.coffee — Premium Coffee Experience",
  description:
    "Where every cup tells a story. Experience the finest specialty coffee at lumiere.coffee — Jakarta's premier specialty cafe.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OurStory />
      <FeaturedMenu />
      <TestimonialsSection />
      <InstagramPreview />
      <LocationSection />
    </>
  );
}
