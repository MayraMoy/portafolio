import { FiAward, FiDownload } from "react-icons/fi";
import { ABOUT_CREDENTIALS, ABOUT_SECTION } from "../../data/about";
import { PROFILE_INFO } from "../../data/profile";
import mayraPhoto from "../../assets/mayra.jpeg";
import Reveal from "../ui/Reveal";

export default function About() {
  return (
    <section
      id="sobre-mi"
      className="border-b border-sapphire-soft/40 bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-sapphire-soft/60 bg-sapphire-bg shadow-sm shadow-sapphire-muted/10">
              <div className="h-60 w-full overflow-hidden sm:h-64">
                <img
                  src={mayraPhoto}
                  alt={PROFILE_INFO.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-2.5 border-b border-sapphire-soft/40 pb-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sapphire-soft/35 text-sapphire-deep">
                    <FiAward className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-sapphire-night">
                    Formación y respaldo
                  </h3>
                </div>

                <div className="mt-5 space-y-5">
                  {ABOUT_CREDENTIALS.map((item) => (
                    <div key={item.title}>
                      <h4 className="font-display text-sm font-semibold text-sapphire-night">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-sapphire-slate">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140} className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-tight text-sapphire-night sm:text-4xl">
              {ABOUT_SECTION.title}
            </h2>
            <p className="mt-4 text-lg font-medium leading-relaxed text-sapphire-deep">
              {ABOUT_SECTION.intro}
            </p>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-sapphire-slate">
              {ABOUT_SECTION.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7">
              <a
                href={PROFILE_INFO.cvUrl}
                download={PROFILE_INFO.cvFileName}
                className="inline-flex items-center gap-2 rounded-full border border-sapphire-soft bg-sapphire-bg px-5 py-2.5 text-sm font-semibold text-sapphire-deep transition hover:border-sapphire hover:bg-sapphire-soft/25"
              >
                <FiDownload className="h-4 w-4 text-sapphire" />
                Descargar CV completo
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
