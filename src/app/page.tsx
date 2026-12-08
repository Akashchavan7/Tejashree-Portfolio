import { getPortrait } from "@/lib/portrait";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { ScrollBand } from "@/components/sections/ScrollBand";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Resume } from "@/components/sections/Resume";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  // Present once a portrait file is added to public/images; see the README.
  const portrait = getPortrait();

  return (
    <>
      <Hero portrait={portrait} />
      <About />
      <Experience />
      <ScrollBand />
      <Skills />
      <Education />
      <Resume />
      <Contact />
    </>
  );
}
