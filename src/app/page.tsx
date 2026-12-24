import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Brands } from "@/components/Brands";
import { Contact } from "@/components/Contact";
import { International } from "@/components/International";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <International />
        <About />
        <Testimonials />
        <Brands />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
