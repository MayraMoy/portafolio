import { FiCheckSquare, FiCode, FiMail, FiPhone } from "react-icons/fi";
import {
  HERO_FEATURE_CARD,
  HERO_VALUE_PROPS,
  PROFILE_INFO,
} from "../../data/profile";
import Reveal from "../ui/Reveal";

export default function HeroHighlightsBar() {
  return (
    <div className="bg-white pt-6 pb-8 sm:pb-10 lg:pt-0">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="grid gap-6 pt-2 sm:grid-cols-2 lg:col-span-7 lg:pt-8">
            {HERO_VALUE_PROPS.map((item) => (
              <div key={item.id} className="flex items-start gap-3">
                <FiCheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-sapphire" />
                <div>
                  <h2 className="font-poppins text-sm font-bold text-sapphire-night sm:text-base">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-sapphire-slate">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5 lg:-mt-16">
            <div className="rounded-xl bg-sapphire p-6 text-white shadow-[0_20px_50px_rgba(6,69,127,0.28)] sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-sapphire shadow-xs">
                  <FiCode className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-poppins text-base font-bold text-white sm:text-lg">
                    {HERO_FEATURE_CARD.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">
                    {HERO_FEATURE_CARD.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/20 pt-4 text-xs font-medium text-white/95 sm:text-sm">
                <a
                  href={PROFILE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-sapphire-soft"
                >
                  <FiPhone className="h-3.5 w-3.5 shrink-0" />
                  {PROFILE_INFO.phoneDisplay}
                </a>
                <a
                  href={`mailto:${PROFILE_INFO.email}`}
                  className="inline-flex min-w-0 items-center gap-1.5 transition hover:text-sapphire-soft"
                >
                  <FiMail className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{PROFILE_INFO.email}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
