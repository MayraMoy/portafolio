import { FiCheck, FiArrowUpRight, FiLayers, FiGlobe } from "react-icons/fi";

const SERVICE_ICONS = {
  "custom-systems": FiLayers,
  "websites-landing": FiGlobe,
};

export default function ServiceCard({ service }) {
  const Icon = SERVICE_ICONS[service.id] || FiLayers;

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-sapphire-soft/60 bg-white p-7 shadow-sm shadow-sapphire-muted/10 transition hover:border-sapphire-muted/60 hover:shadow-md">
      <div>
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-sapphire-soft/30 text-sapphire-deep ring-1 ring-sapphire-soft">
          <Icon className="h-5 w-5" />
        </div>

        <h3 className="font-display text-xl font-semibold text-sapphire-night">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-sapphire-slate sm:text-base">
          {service.description}
        </p>

        <ul className="mt-6 space-y-3 border-t border-sapphire-soft/30 pt-5">
          {service.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-sapphire-slate"
            >
              <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-sapphire" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 pt-2">
        <a
          href={service.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sapphire-soft/25 px-5 py-3 text-sm font-semibold text-sapphire-deep ring-1 ring-sapphire-soft transition hover:bg-sapphire hover:text-white hover:ring-sapphire"
        >
          {service.ctaLabel}
          <FiArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
