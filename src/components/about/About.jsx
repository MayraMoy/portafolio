import { FiMapPin } from "react-icons/fi";
import { ABOUT_SECTION } from "../../data/about";
import { PROFILE_INFO } from "../../data/profile";
import mayraPhoto from "../../assets/mayra.jpg";
import programadorImg from "../../assets/programador.webp";
import Reveal from "../ui/Reveal";

export default function About() {
  return (
    <section id="sobre-mi" className="bg-[#F5F8FD] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-sapphire-soft/45 bg-white shadow-[0_18px_45px_rgba(38,43,64,0.08)]">
            <div className="grid lg:grid-cols-12">
              {/* Left Profile Column */}
              <div className="border-b border-sapphire-soft/35 bg-[#F9FBFE] lg:col-span-4 lg:border-r lg:border-b-0">
                <div className="relative h-28 overflow-hidden bg-sapphire-night sm:h-32">
                  <img
                    src={programadorImg}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#262B40]/85 via-[#262B40]/65 to-[#06457F]/55"
                  />
                </div>

                <div className="px-6 pb-6 sm:px-7 sm:pb-8">
                  <div className="relative -mt-12 mb-4 h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-white shadow-md">
                    <img
                      src={mayraPhoto}
                      alt={PROFILE_INFO.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <h3 className="font-poppins text-xl font-bold text-sapphire-night">
                    Mayra Yazmin Moyano
                  </h3>
                  <p className="mt-1 text-sm font-medium leading-snug text-sapphire-deep">
                    Desarrolladora Full Stack | Desarrollo Web y Aplicaciones a
                    Medida
                  </p>
                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-sapphire-muted">
                    <FiMapPin className="h-3.5 w-3.5 shrink-0 text-sapphire" />
                    <span>{PROFILE_INFO.location}</span>
                  </p>
                </div>
              </div>

              {/* Right Bio Column */}
              <div className="p-6 sm:p-8 lg:col-span-8 lg:p-10">
                <h2 className="font-poppins text-2xl font-bold leading-snug tracking-tight text-sapphire-night sm:text-3xl">
                  {ABOUT_SECTION.intro}
                </h2>

                <div className="mt-5 space-y-4 text-base leading-relaxed text-sapphire-slate">
                  {ABOUT_SECTION.story.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
