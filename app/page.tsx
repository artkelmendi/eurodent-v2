import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Iris from "@/components/Iris";
import Statement from "@/components/Statement";
import Treatments from "@/components/Treatments";
import Results from "@/components/Results";
import Doctors from "@/components/Doctors";
import Standard from "@/components/Standard";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Nav />
      <main className="relative z-10 bg-white">
        <Hero />
        <Iris />
        <Statement />
        <Treatments />
        <Results />
        <Doctors />
        <Standard />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
