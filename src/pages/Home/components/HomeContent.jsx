const HomeContent = () => (
  <div className="relative z-[1] w-full flex flex-col items-start text-left select-none">
    <h1
      aria-label="Mayra Moyano"
      className="w-full flex flex-col items-start gap-2 sm:gap-3 font-lora font-normal uppercase text-[clamp(3.2rem,10.2vw,152px)] leading-[0.95] tracking-[0.04em] text-white"
    >
      <span className="inline-block animate-mayra-in">Mayra</span>
      <span className="inline-block animate-moyano-sequence">Moyano</span>
    </h1>

    <div className="mt-6 flex flex-col lg:flex-row lg:items-center gap-x-8 gap-y-1.5 font-lato text-[clamp(0.9rem,1.4vw,1.1rem)] font-normal tracking-[0.02em] text-white/80 animate-subtitles-reveal">
      <span>Desarrolladora Full Stack</span>
      <span>Técnica Superior en Desarrollo de Software</span>
    </div>
  </div>
);

export default HomeContent;