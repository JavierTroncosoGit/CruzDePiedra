import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import Process from "@/components/sections/Process";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import ContactForm from "@/components/sections/ContactForm";
import CTASection from "@/components/sections/CTASection";
import LogoMarquee from "@/components/sections/LogoMarquee";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <Benefits />
        <Process />
        <Gallery />
        <FAQ />
        <ContactForm />
        <CTASection />
      </main>
    </>
  );
}
