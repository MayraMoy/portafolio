import { FiMail, FiDownload, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { PROFILE_INFO } from "../../data/profile";

export default function HeroIntro() {
  return (
    <div>
      <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-sapphire-night sm:text-5xl">
        Hola, soy {PROFILE_INFO.name}.{" "}
        <span className="text-sapphire">
          Desarrollo soluciones web a medida.
        </span>
      </h1>

      <p className="mt-5 max-w-xl text-base leading-relaxed text-sapphire-slate sm:text-lg">
        {PROFILE_INFO.summary}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3.5">
        <a
          href={PROFILE_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full bg-sapphire px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-sapphire/25 transition hover:bg-sapphire-deep"
        >
          <FaWhatsapp className="h-4 w-4" />
          Hablemos por WhatsApp
          <FiArrowUpRight className="h-4 w-4" />
        </a>

        <a
          href={`mailto:${PROFILE_INFO.email}`}
          className="inline-flex items-center gap-2 rounded-full border border-sapphire-soft bg-white px-6 py-3.5 text-sm font-semibold text-sapphire-night transition hover:border-sapphire-muted hover:bg-sapphire-soft/15"
        >
          <FiMail className="h-4 w-4 text-sapphire" />
          Enviar email
        </a>

        <a
          href={PROFILE_INFO.cvUrl}
          download={PROFILE_INFO.cvFileName}
          className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-sapphire-slate transition hover:text-sapphire-deep"
        >
          <FiDownload className="h-4 w-4 text-sapphire" />
          Descargar CV
        </a>
      </div>
    </div>
  );
}
