import Navbar from "../components/layout/Navbar";
import Hero from "../components/hero/Hero";
import Services from "../components/services/Services";
import Projects from "../components/projects/Projects";
import About from "../components/about/About";
import ContactSection from "../components/contact/ContactSection";
import Footer from "../components/layout/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-sapphire-bg text-sapphire-night selection:bg-sapphire-soft/40 selection:text-sapphire-deep">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <About />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
