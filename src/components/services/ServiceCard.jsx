import { FiCheck, FiArrowRight } from "react-icons/fi";

export default function ServiceCard({ service }) {
  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-sapphire-soft/45 bg-white shadow-[0_18px_45px_rgba(38,43,64,0.08)] transition duration-300 hover:-translate-y-0.5 hover:border-sapphire-soft hover:shadow-[0_24px_55px_rgba(38,43,64,0.12)]">
      <div>
        <div className="relative h-52 w-full overflow-hidden bg-sapphire-bg sm:h-60">
          <img
            src={service.imageSrc}
            alt={service.imageAlt}
            className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-sapphire-night/10"
          />
        </div>

        <div className="p-6 sm:p-7">
          <h3 className="font-poppins text-xl font-bold text-sapphire-night">
            {service.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-sapphire-slate sm:text-base">
            {service.description}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-sapphire-soft/35 pt-5">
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
      </div>

      <div className="px-6 pb-6 sm:px-7 sm:pb-7">
        <a
          href={service.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg border-[1.5px] border-sapphire-soft bg-[#F5F8FD] px-5 py-3 text-sm font-semibold text-sapphire-deep transition hover:border-sapphire hover:bg-sapphire hover:text-white"
        >
          {service.ctaLabel}
          <FiArrowRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
