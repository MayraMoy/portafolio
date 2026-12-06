import { PROJECTS_LIST, PROJECTS_SECTION } from "../../data/projects";
import Reveal from "../ui/Reveal";
import ResponsiveCardGrid from "../ui/ResponsiveCardGrid";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section
      id="proyectos"
      className="border-b border-sapphire-soft/40 bg-sapphire-bg py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-sapphire-night sm:text-4xl">
            {PROJECTS_SECTION.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-sapphire-slate sm:text-lg">
            {PROJECTS_SECTION.subtitle}
          </p>
        </Reveal>

        <ResponsiveCardGrid desktopBreakpoint="lg" className="mt-12">
          {PROJECTS_LIST.map((project, index) => (
            <Reveal key={project.id} delay={index * 140} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </ResponsiveCardGrid>
      </div>
    </section>
  );
}
