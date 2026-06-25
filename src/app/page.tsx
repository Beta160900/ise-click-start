import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ThreeDSection from "@/components/ThreeDSection";
import GallerySection from "@/components/GallerySection";
import VersionComparisonSection from "@/components/VersionComparisonSection";
import FutureSection from "@/components/FutureSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <HowItWorksSection />
        <ThreeDSection />
        <GallerySection />
        <VersionComparisonSection />
        <FutureSection />
      </main>
      <Footer />
    </>
  );
}
