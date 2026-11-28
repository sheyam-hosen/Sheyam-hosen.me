import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Starfield from "@/components/Starfield";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030712] text-zinc-100 flex flex-col relative selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* Premium Animated Loading Screen */}
      <LoadingScreen />

      {/* Space & Starfield Ambient Background */}
      <Starfield />

      {/* Floating Pill Navigation */}
      <Navbar />

      {/* Website Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
