import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { ChannelsSection } from "./ChannelsSection";
import { PricingSection } from "./PricingSection";
import { FeaturesSection } from "./FeaturesSection";
import { Footer } from "./Footer";

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ChannelsSection />
        <FeaturesSection />
        <PricingSection />
      </main>
      <Footer />
    </>
  );
}