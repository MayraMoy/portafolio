import { FiArrowUpRight } from "react-icons/fi";
import CardImageCarousel from "./CardImageCarousel";

const ProjectCard = ({ project, index, onOpenDetails }) => {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="group flex flex-col">
      <div
        onClick={() => onOpenDetails(project)}
        className="cursor-pointer rounded-2xl overflow-hidden border border-white/[0.1] bg-white/[0.02] transition-colors duration-300 group-hover:border-[#e7d7b9]/40"
      >
        <CardImageCarousel project={project} />
      </div>

      <div className="pt-5 flex flex-col gap-2.5">
        <div className="flex items-center gap-3 font-lato text-[0.78rem] tracking-[0.14em] uppercase text-[#e7d7b9]/75">
          <span>{number}</span>
          {project.role && (
            <>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="text-white/50 truncate normal-case tracking-[0.02em]">
                {project.role.split("|")[0].trim()}
              </span>
            </>
          )}
        </div>

        <h3 className="font-lora text-[clamp(1.25rem,1.8vw,1.55rem)] font-normal text-white leading-snug m-0">
          {project.title}
        </h3>

        <div className="pt-1">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 bg-transparent border-0 border-b border-white/25 px-0 pb-1 font-lato text-[0.9rem] font-normal text-white/85 cursor-pointer transition-colors duration-200 hover:text-[#e7d7b9] hover:border-[#e7d7b9]"
            onClick={() => onOpenDetails(project)}
          >
            <span>Explorar proyecto</span>
            <FiArrowUpRight className="text-sm opacity-80" />
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
