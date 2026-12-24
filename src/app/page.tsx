import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionPreferences } from "@/components/layout/MotionPreferences";
import { SiteMotion } from "@/components/layout/SiteMotion";
import { StructuredData } from "@/components/layout/StructuredData";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Stage } from "@/components/stage/Stage";

export default function Page() {
  return (
    <MotionPreferences>
      <StructuredData />
      <Header />
      <main id="content">
        <div className="relative">
          <div className="stage-slot-top" data-stage-slot="top" />
          <Hero />
          <About />
        </div>
        <Skills />
        <Experience />
        <Projects />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <Stage />
      <SiteMotion />
    </MotionPreferences>
  );
}
