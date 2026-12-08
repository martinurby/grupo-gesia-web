import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Value } from "@/components/value";
import { Reach } from "@/components/reach";
import { Brands } from "@/components/brands";
import { Sectors } from "@/components/sectors";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <span id="top" />
      <main>
        <Hero />
        <Marquee />
        <Value />
        <Reach />
        <Brands />
        <Sectors />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
