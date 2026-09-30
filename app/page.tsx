import { About } from "@/components/about/about";
import { Capabilities } from "@/components/capabilities/capabilities";
import { Contact } from "@/components/contact/contact";
import { Experience } from "@/components/experience/experience";
import { Hero } from "@/components/hero/hero";
import { ProjectsSection } from "@/components/projects/projects-section";
import { Resources } from "@/components/resources/resources";
import { Technologies } from "@/components/technologies/technologies";
import { ScrollStage } from "@/components/ui/scroll-stage";

export default function HomePage() {
  return (
    <ScrollStage>
      <Hero />
      <Capabilities />
      <ProjectsSection />
      <Experience />
      <Technologies />
      <Resources />
      <About />
      <Contact />
    </ScrollStage>
  );
}
