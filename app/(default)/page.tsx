export const metadata = {
  title: "Home - Open PRO",
  description: "Page description",
};

import PageIllustration from "@/components/page-illustration";
import Hero from "@/components/hero-home";
import About from "@/components/aboutme";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <>
      <PageIllustration />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
