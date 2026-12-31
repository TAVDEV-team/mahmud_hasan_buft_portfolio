import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Leadership from "../components/Leadership";
import Works from "../components/Works";
import Fieldwork from "../components/Fieldwork";
import Skills from "../components/Skills";
import Entrepreneurship from "../components/Entrepreneurship";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Fieldwork />
        <Leadership />
        <Works />
        <Skills />
        <Entrepreneurship />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
