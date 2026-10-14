import Navbar from "@/components/layout/navbar";
import Hero from "@/components/hero/Hero";
import { About } from "@/components/about/about";
import { Skills } from "@/components/skills/skills";
import { Projects } from "@/components/projects/projects";
import { Education } from "@/components/education/education";
import { Experience } from "@/components/experience/experience";
import { Certifications } from "@/components/certifications/certifications";
import { Contact } from "@/components/contact/contact";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="relative flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  );
}