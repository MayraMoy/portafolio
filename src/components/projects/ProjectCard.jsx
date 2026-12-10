import { FiArrowRight } from "react-icons/fi";
import ProjectVideoPlayer from "./ProjectVideoPlayer";

export default function ProjectCard({ project }) {
  return (
    <article className="grid items-center gap-6 rounded-2xl border border-sapphire-soft/45 bg-white p-5 shadow-[0_18px_45px_rgba(38,43,64,0.08)] sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-8">
      <div className="lg:col-span-7">
        <ProjectVideoPlayer
          src={project.videoSrc}
          title={project.videoTitle}
          browserUrl={project.browserUrl}
        />
      </div>

      <div className="lg:col-span-5">
        <h3 className="font-poppins text-2xl font-bold text-sapphire-night sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-1.5 text-xs font-semibold text-sapphire-muted sm:text-sm">
          {project.meta}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-sapphire-slate sm:text-base">
          {project.summary}
        </p>

        <div className="mt-6">
          <a
            href={project.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-sapphire px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-sapphire/20 transition hover:bg-sapphire-deep sm:w-auto"
          >
            {project.ctaLabel}
            <FiArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
