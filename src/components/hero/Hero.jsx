import Reveal from "../ui/Reveal";
import HeroIntro from "./HeroIntro";
import HeroContactCard from "./HeroContactCard";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-sapphire-soft/40 bg-gradient-to-b from-white via-sapphire-bg to-sapphire-soft/20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-0 h-[420px] w-[520px] rounded-full bg-sapphire-soft/35 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-12 sm:py-16 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-7">
            <HeroIntro />
          </Reveal>
          <Reveal delay={140} className="min-w-0 lg:col-span-5">
            <HeroContactCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
