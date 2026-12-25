import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Fieldwork from "../components/Fieldwork";
import Leadership from "../components/Leadership";
import Entrepreneurship from "../components/Entrepreneurship";
import Works from "../components/Works";
import Skills from "../components/Skills";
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
        <Entrepreneurship />
        <Works />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
