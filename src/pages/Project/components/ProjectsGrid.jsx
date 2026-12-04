import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import CardImageCarousel from "./CardImageCarousel";

const ProjectsGrid = ({
  projects,
  initialVisibleCount = 3,
  showAll = true,
  activeIndex,
  onToggle,
  onOpenDetails,
}) => (
  <div className="border-t border-white/[0.08]">
    {projects.map((project, index) => {
      const isOpen = index === activeIndex;
      const isExtra = index >= initialVisibleCount;
      const isRowVisible = !isExtra || showAll;
      const shortRole = project.role ? project.role.split("|")[0].trim() : "";

      return (
        <div
          key={project.title}
          aria-hidden={!isRowVisible}
          className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isRowVisible
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden border-b border-white/[0.08]">
            <button
              type="button"
              tabIndex={isRowVisible ? 0 : -1}
              onClick={() => onToggle(index)}
              aria-expanded={isOpen}
              className="group w-full text-left bg-transparent border-0 py-6 px-1 flex items-center justify-between gap-6 cursor-pointer"
            >
              <div className="flex flex-col gap-1.5">
                <h3
                  className={`font-lora text-[clamp(1.18rem,1.8vw,1.55rem)] font-normal leading-snug m-0 transition-colors duration-200 ${
                    isOpen
                      ? "text-[#e7d7b9]"
                      : "text-white/80 group-hover:text-white"
                  }`}
                >
                  {project.title}
                </h3>

                {shortRole && (
                  <span className="font-lato font-light text-[0.86rem] text-white/45">
                    {shortRole}
                  </span>
                )}
              </div>

              <span
                aria-hidden="true"
                className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  isOpen
                    ? "border-[#e7d7b9]/50 text-[#e7d7b9] rotate-45"
                    : "border-white/15 text-white/50 group-hover:border-white/40 group-hover:text-white rotate-0"
                }`}
              >
                <FiPlus className="text-sm" />
              </span>
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-7 pt-1 px-1 grid grid-cols-1 md:grid-cols-[360px_1fr] gap-6 md:gap-10 items-center">
                  <div
                    onClick={() => onOpenDetails(project)}
                    className="group/img cursor-pointer rounded-xl overflow-hidden border border-white/[0.1] bg-white/[0.02] transition-colors duration-200 hover:border-[#e7d7b9]/40"
                  >
                    <CardImageCarousel project={project} className="aspect-[16/10]" />
                  </div>

                  <div className="flex flex-col gap-4 items-start">
                    <p className="font-lato font-light text-[0.96rem] leading-[1.75] text-white/75 max-w-[56ch] m-0">
                      {project.description}
                    </p>

                    <button
                      type="button"
                      tabIndex={isRowVisible && isOpen ? 0 : -1}
                      className="inline-flex items-center gap-1.5 bg-transparent border-0 border-b border-white/25 px-0 pb-1 font-lato text-[0.9rem] font-normal text-white cursor-pointer transition-colors duration-200 hover:text-[#e7d7b9] hover:border-[#e7d7b9]"
                      onClick={() => onOpenDetails(project)}
                    >
                      <span>Explorar proyecto</span>
                      <FiArrowUpRight className="text-sm opacity-80" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

export default ProjectsGrid;
