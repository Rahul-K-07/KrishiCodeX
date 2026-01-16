import ScrollExpansionHero from "@/components/blocks/scroll-expansion-hero";
import Navbar from "@/components/sections/navbar";
import PlantSelection from "@/components/sections/plant-selection";
import AdvancedSearch from "@/components/sections/advanced-search";
import ProjectsSection from "@/components/sections/projects-section";
import AboutSection from "@/components/sections/about-section";

export default function Home() {
  return (
    <div id="home" className="min-h-screen bg-white dark:bg-black">
      <Navbar />
      <ScrollExpansionHero />
      <PlantSelection />
      <AdvancedSearch />
      <ProjectsSection />
      <AboutSection />
    </div>
  );
}
