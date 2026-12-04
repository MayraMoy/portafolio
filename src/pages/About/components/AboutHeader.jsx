const AboutHeader = () => (
  <div className="mb-16">
    <h2 className="font-lora font-normal uppercase text-[clamp(2.8rem,6vw,5rem)] text-white leading-[0.98] tracking-[0.03em] mb-7 text-left">
      SOBRE MÍ
    </h2>

    <div className="flex flex-col gap-4 max-w-[115ch] font-lato text-[clamp(0.9rem,1.4vw,1.1rem)] font-normal tracking-[0.02em] leading-[1.75] text-white/75 [&_strong]:text-[#e7d7b9] [&_strong]:font-normal">
      <p className="m-0">
        Diseño y desarrollo <strong>aplicaciones web Full Stack</strong>, abordando
        proyectos <strong>de punta a punta</strong>: desde el análisis de necesidades
        y la definición de la arquitectura hasta la implementación, la experiencia
        de usuario y el despliegue.
      </p>

      <p className="m-0">
        Soy <strong>Técnica Superior en Desarrollo de Software</strong> y cuento
        con la certificación de <strong>Programadora Profesional</strong>. Tengo
        experiencia en el desarrollo de sistemas a lo largo de{" "}
        <strong>todo su ciclo de vida</strong>, desde su concepción hasta su
        puesta en funcionamiento.
      </p>
    </div>
  </div>
);

export default AboutHeader;
