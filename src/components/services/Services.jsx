import { FiArrowUpRight } from "react-icons/fi";
import { SERVICES_LIST, SERVICES_SECTION } from "../../data/services";
import Reveal from "../ui/Reveal";
import ResponsiveCardGrid from "../ui/ResponsiveCardGrid";
import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section
      id="servicios"
      className="border-b border-sapphire-soft/40 bg-[#F5F8FD] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-sapphire-night sm:text-4xl">
            {SERVICES_SECTION.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-sapphire-slate sm:text-lg">
            {SERVICES_SECTION.subtitle}
          </p>
        </Reveal>

        <ResponsiveCardGrid desktopBreakpoint="md" className="mt-12">
          {SERVICES_LIST.map((service, index) => (
            <Reveal key={service.id} delay={index * 120} className="h-full">
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </ResponsiveCardGrid>

        <Reveal delay={180}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-sapphire-soft/50 bg-white px-6 py-5 shadow-xs sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-sapphire-slate sm:text-base">
              {SERVICES_SECTION.ctaPrompt}
            </p>
            <a
              href={SERVICES_SECTION.ctaWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-sapphire px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sapphire-deep"
            >
              {SERVICES_SECTION.ctaLabel}
              <FiArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
