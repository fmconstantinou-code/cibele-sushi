import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";
import InstagramCTA from "@/components/InstagramCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <About />
        <Gallery />
        <section id="contato">
          <Location />
          <InstagramCTA />
        </section>
      </main>
      <Footer />
    </>
  );
}
