import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import StatsSection from "@/components/sections/StatsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ReferencesSection from "@/components/sections/ReferencesSection";
import FAQSection from "@/components/sections/FAQSection";
import PartnersSection from "@/components/sections/PartnersSection";
import GallerySection from "@/components/sections/GallerySection";

export default function Home() {
  return (
    <main>
      <Hero />
      <StatsSection />
      <About />
      <Services />
      <ProjectsSection />
      <GallerySection />
      <ReferencesSection />
      <WhyUs />
      <Process />
      <FAQSection />
      <PartnersSection />
      <Contact />
    </main>
  );
}
