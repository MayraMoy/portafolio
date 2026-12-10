import HeroBanner from "./HeroBanner";
import HeroHighlightsBar from "./HeroHighlightsBar";

export default function Hero() {
  return (
    <section id="inicio" className="relative">
      <HeroBanner />
      <HeroHighlightsBar />
    </section>
  );
}
