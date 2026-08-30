import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import About from "@/components/About";
import Location from "@/components/Location";
import InstagramCTA from "@/components/InstagramCTA";
import Footer from "@/components/Footer";

// Galeria removida por enquanto (o cardápio já mostra fotos dos produtos).
// Componente e dados continuam em src/components/Gallery.tsx e src/data/gallery.ts
// prontos para voltar — é só reimportar e renderizar <Gallery /> de novo aqui.

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <About />
        <section id="contato">
          <Location />
          <InstagramCTA />
        </section>
      </main>
      <Footer />
    </>
  );
}
