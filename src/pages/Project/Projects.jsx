import { useState } from "react";
import florOne from "../../assets/flores/flor1.webp";
import { projectsData } from "./data/projectsData";
import { getProjectSlug } from "./utils/projectSlug";
import ProjectsHeader from "./components/ProjectsHeader";
import ProjectsGrid from "./components/ProjectsGrid";

const INITIAL_VISIBLE_COUNT = 3;

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const hasMore = projectsData.length > INITIAL_VISIBLE_COUNT;

  const handleToggle = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  const handleToggleShowAll = () => {
    setShowAll((prev) => {
      if (prev && activeIndex !== null && activeIndex >= INITIAL_VISIBLE_COUNT) {
        setActiveIndex(0);
      }
      return !prev;
    });
  };

  const handleOpenProjectPage = (project) => {
    window.location.hash = `proyecto/${getProjectSlug(project.title)}`;
  };

  return (
    <section
      id="proyectos"
      className="relative overflow-hidden w-full box-border bg-[#060606] text-white font-lato px-[5%] pt-[148px] pb-[120px] max-[768px]:px-[6%] max-[768px]:pt-[124px] max-[768px]:pb-[80px] max-[480px]:px-[4%] max-[480px]:pt-[112px] max-[480px]:pb-[60px]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0"
      >
        <img
          src={florOne}
          alt=""
          loading="lazy"
          className="absolute bottom-8 sm:bottom-14 left-[2%] w-[155px] sm:w-[215px] h-auto opacity-[0.16]"
        />
      </div>

      <div className="relative z-[2] max-w-[1280px] mx-auto w-full">
        <ProjectsHeader />
        <ProjectsGrid
          projects={projectsData}
          initialVisibleCount={INITIAL_VISIBLE_COUNT}
          showAll={showAll}
          activeIndex={activeIndex}
          onToggle={handleToggle}
          onOpenDetails={handleOpenProjectPage}
        />

        {hasMore && (
          <div className="mt-8 flex justify-start">
            <button
              type="button"
              onClick={handleToggleShowAll}
              className="group inline-flex items-center gap-2.5 bg-transparent border border-white/15 rounded-full px-5 py-2.5 cursor-pointer font-lato text-[0.9rem] font-light text-[#e7d7b9] transition-all duration-300 hover:border-[#e7d7b9] hover:bg-[#e7d7b9]/5 active:scale-[0.97]"
            >
              <span>{showAll ? "Ver menos proyectos" : "Ver más proyectos"}</span>
              <span
                aria-hidden="true"
                className={`text-base leading-none inline-block transition-transform duration-300 ${
                  showAll ? "rotate-45" : "rotate-0 group-hover:rotate-90"
                }`}
              >
                +
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
