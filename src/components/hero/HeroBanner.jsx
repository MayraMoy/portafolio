import { FiCheckCircle, FiArrowRight } from "react-icons/fi";
import { HERO_BANNER } from "../../data/profile";
import programadorImg from "../../assets/programador.webp";
import Reveal from "../ui/Reveal";

export default function HeroBanner() {
  return (
    <div className="relative overflow-hidden bg-sapphire-night">
      <img
        src={programadorImg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#262B40]/95 via-[#262B40]/82 to-[#06457F]/70"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-18 sm:pt-18 sm:pb-22 lg:pt-20 lg:pb-24">
        <Reveal className="max-w-3xl">
          <h1 className="font-poppins text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-5xl">
            {HERO_BANNER.titleLine1}
            <span className="mt-1.5 block text-2xl font-semibold text-sapphire-soft sm:text-4xl">
              {HERO_BANNER.titleLine2}
            </span>
          </h1>

          <ul className="mt-6 space-y-2.5 sm:mt-7">
            {HERO_BANNER.bullets.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm font-medium text-white/95 sm:text-base"
              >
                <FiCheckCircle className="h-4 w-4 shrink-0 text-sapphire-soft" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <a
              href={HERO_BANNER.ctaHref}
              className="inline-flex items-center gap-3 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-sapphire-night shadow-lg shadow-black/20 transition hover:bg-[#F5F8FD] hover:text-sapphire-deep"
            >
              {HERO_BANNER.ctaLabel}
              <FiArrowRight className="h-4 w-4 text-sapphire" />
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
