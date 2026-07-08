import { NavigationBar } from "./_components/layout/NavigationBar";
import { Footer } from "./_components/layout/Footer";
import { HeroSection } from "./_components/landing/HeroSection";
import { FeatureCardsGrid } from "./_components/landing/FeatureCardsGrid";
import { StatsSection } from "./_components/landing/StatsSection";
import { CoursePreviewSection } from "./_components/landing/CoursePreviewSection";
import { LogoRail } from "./_components/landing/LogoRail";
import { SectionDivider } from "./_components/primitives/SectionDivider";

export default function Home() {
  return (
    <>
      <NavigationBar />
      <main>
        <HeroSection />
        <FeatureCardsGrid />
        <SectionDivider />
        <StatsSection />
        <SectionDivider />
        <CoursePreviewSection />
        <SectionDivider />
        <LogoRail />
      </main>
      <Footer />
    </>
  );
}
