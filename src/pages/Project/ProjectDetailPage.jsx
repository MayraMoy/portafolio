import { useEffect, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiGithub } from "react-icons/fi";
import { projectsData } from "./data/projectsData";
import { getProjectSlug } from "./utils/projectSlug";
import Lightbox from "./components/Lightbox";

const ProjectDetailPage = ({ project, onBack, onSelectProject }) => {
  const images = project.images || [];
  const [imageIndex, setImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [project.title]);

  const currentIdx = projectsData.findIndex((p) => p.title === project.title);
  const nextProject =
    currentIdx >= 0
      ? projectsData[(currentIdx + 1) % projectsData.length]
      : null;

  return (
    <main className="min-h-screen w-full box-border bg-[#060606] text-white font-lato px-[5%] pt-12 sm:pt-16 pb-[110px] max-[768px]:px-[6%] max-[768px]:pb-[80px]">
      <div className="max-w-[1120px] mx-auto w-full">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 bg-transparent border-0 p-0 mb-10 cursor-pointer font-lato text-[0.92rem] font-normal text-white/65 transition-colors duration-200 hover:text-[#e7d7b9]"
        >
          <FiArrowLeft className="text-base" />
          <span>Volver a proyectos</span>
        </button>

        <header className="mb-10">
          {project.role && (
            <p className="font-lato text-[0.86rem] uppercase tracking-[0.1em] text-[#e7d7b9] mb-3 m-0">
              {project.role}
            </p>
          )}

          <h1 className="font-lora font-normal text-[clamp(2.1rem,4.5vw,3.6rem)] leading-[1.1] text-white m-0 mb-6">
            {project.title}
          </h1>

          {(project.repoLink || project.demoLink) && (
            <div className="flex flex-wrap gap-3.5">
              {project.demoLink && (
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2.5 px-6 rounded-full font-lato text-sm font-normal no-underline transition-colors duration-200 text-[#060606] bg-[#e7d7b9] hover:bg-[#f2e6cf]"
                >
                  <FiExternalLink />
                  <span>Ver Demo</span>
                </a>
              )}

              {project.repoLink && (
                <a
                  href={project.repoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2.5 px-6 rounded-full font-lato text-sm font-normal no-underline transition-colors duration-200 text-white/85 bg-transparent border border-white/20 hover:border-[#e7d7b9] hover:text-[#e7d7b9]"
                >
                  <FiGithub />
                  <span>Repositorio</span>
                </a>
              )}
            </div>
          )}
        </header>

        {images.length > 0 && (
          <div className="mb-14">
            <div
              onClick={() => setIsZoomed(true)}
              className="relative w-full aspect-[16/9] max-h-[540px] rounded-2xl overflow-hidden border border-white/[0.1] bg-white/[0.02] cursor-zoom-in"
            >
              <img
                src={images[imageIndex]}
                alt={`${project.title} captura ${imageIndex + 1}`}
                className="w-full h-full object-cover block"
              />
            </div>

            {images.length > 1 && (
              <div className="flex flex-wrap gap-3 mt-4">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setImageIndex(idx)}
                    aria-label={`Ver captura ${idx + 1}`}
                    className={`w-24 h-16 rounded-lg overflow-hidden border cursor-pointer p-0 transition-all duration-200 ${
                      idx === imageIndex
                        ? "border-[#e7d7b9] opacity-100"
                        : "border-white/15 opacity-55 hover:opacity-85"
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover block"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-12 lg:gap-16 items-start">
          <div className="flex flex-col gap-10">
            <section>
              <h2 className="font-lora text-[1.45rem] font-normal text-white pb-3 mb-5 border-b border-white/[0.1]">
                Sobre el proyecto
              </h2>
              <p className="font-lato font-normal text-[1.02rem] leading-[1.85] text-white/80 m-0">
                {project.longDescription || project.description}
              </p>
            </section>

            {project.features && project.features.length > 0 && (
              <section>
                <h2 className="font-lora text-[1.45rem] font-normal text-white pb-3 mb-5 border-b border-white/[0.1]">
                  Decisiones técnicas
                </h2>
                <ul className="list-none p-0 m-0 flex flex-col gap-3.5">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 font-lato font-normal text-[0.98rem] leading-[1.75] text-white/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#e7d7b9] shrink-0"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="flex flex-col gap-8">
            <div>
              <h2 className="font-lora text-[1.45rem] font-normal text-white pb-3 mb-5 border-b border-white/[0.1]">
                Stack tecnológico
              </h2>
              <div className="flex flex-wrap gap-2">
                {(project.stack || []).map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/15 rounded-full px-3.5 py-1.5 font-lato text-[0.86rem] font-normal text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {nextProject && nextProject.title !== project.title && (
          <div className="mt-16 pt-8 border-t border-white/[0.1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="font-lato text-sm uppercase tracking-[0.12em] text-white/45">
              Siguiente proyecto
            </span>

            <button
              type="button"
              onClick={() => onSelectProject(getProjectSlug(nextProject.title))}
              className="group inline-flex items-center gap-3 bg-transparent border-0 p-0 cursor-pointer text-left font-lora text-[1.25rem] sm:text-[1.45rem] font-normal text-white transition-colors duration-200 hover:text-[#e7d7b9]"
            >
              <span>{nextProject.title}</span>
              <FiArrowRight className="text-lg transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>

      {isZoomed && images[imageIndex] && (
        <Lightbox
          image={images[imageIndex]}
          alt={`${project.title} ampliada`}
          onClose={() => setIsZoomed(false)}
        />
      )}
    </main>
  );
};

export default ProjectDetailPage;
