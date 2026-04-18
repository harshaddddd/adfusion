import HeroCanvas from "@/components/HeroCanvas";
import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";
import TeamsSection from "@/components/TeamsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroCanvas />
      <ServicesSection />
      <TeamsSection />
      <Footer />
    </main>
  );
}
