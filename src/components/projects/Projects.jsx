import { PROJECTS_LIST, PROJECTS_SECTION } from "../../data/projects";
import Reveal from "../ui/Reveal";
import ProjectCarousel from "./ProjectCarousel";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="proyectos" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <ProjectCarousel
          header={
            <Reveal>
              <h2 className="font-poppins text-3xl font-bold tracking-tight text-sapphire-night sm:text-4xl">
                {PROJECTS_SECTION.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-sapphire-slate sm:text-lg">
                {PROJECTS_SECTION.subtitle}
              </p>
            </Reveal>
          }
        >
          {PROJECTS_LIST.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ProjectCarousel>
      </div>
    </section>
  );
}
