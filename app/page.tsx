import Header from "@/components/sections/header";
import HeroSection from "@/components/sections/hero-section";
import FeaturedCases from "@/components/sections/featured-cases";
import WhyChooseUs from "@/components/sections/why-choose-us";
import PricingSection from "@/components/sections/pricing-section";
import ProcessSection from "@/components/sections/process-section";
import GuidesSection from "@/components/sections/guides-section";
import BookingSection from "@/components/sections/booking-section";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturedCases />
        <WhyChooseUs />
        <PricingSection />
        <ProcessSection />
        <GuidesSection />
        <BookingSection />
      </main>
      <Footer />
    </>
  );
}
