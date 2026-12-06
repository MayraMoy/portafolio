import { FiCheck, FiArrowUpRight } from "react-icons/fi";
import ProjectVideoPlayer from "./ProjectVideoPlayer";

export default function ProjectCard({ project }) {
  return (
    <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-sapphire-soft/60 bg-white shadow-sm shadow-sapphire-muted/10 transition hover:border-sapphire-muted/60 hover:shadow-md">
      <div>
        <ProjectVideoPlayer src={project.videoSrc} title={project.videoTitle} />

        <div className="p-6 sm:p-7">
          <h3 className="font-display text-xl font-semibold text-sapphire-night">
            {project.title}
          </h3>

          <p className="mt-1 text-xs font-medium text-sapphire-muted">
            {project.meta}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-sapphire-slate sm:text-base">
            {project.description}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-sapphire-soft/30 pt-5">
            {project.highlights.map((item) => (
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
          href={project.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sapphire-soft/25 px-5 py-3 text-sm font-semibold text-sapphire-deep ring-1 ring-sapphire-soft transition hover:bg-sapphire hover:text-white hover:ring-sapphire"
        >
          {project.ctaLabel}
          <FiArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
