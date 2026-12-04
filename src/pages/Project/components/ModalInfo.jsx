import { FiGithub, FiExternalLink } from "react-icons/fi";

const SectionHeading = ({ children }) => (
  <h4 className="font-lora text-[0.98rem] font-normal text-[#e7d7b9] mb-2.5 tracking-[0.02em]">
    {children}
  </h4>
);

const ModalInfo = ({ project }) => (
  <div>
    <div className="mb-6">
      <SectionHeading>Descripción del Proyecto</SectionHeading>
      <p className="font-lato font-light text-[0.94rem] leading-[1.7] text-white/75 m-0">
        {project.longDescription || project.description}
      </p>
    </div>

    {project.features && project.features.length > 0 && (
      <div className="mb-6">
        <SectionHeading>Decisiones Técnicas</SectionHeading>
        <ul className="pl-5 font-lato font-light text-[0.9rem] text-white/75 m-0 list-disc">
          {project.features.map((feature, idx) => (
            <li key={idx} className="mb-1.5 leading-relaxed">
              {feature}
            </li>
          ))}
        </ul>
      </div>
    )}

    <div className="mb-6">
      <SectionHeading>Tecnologías Utilizadas</SectionHeading>
      <p className="font-lato font-light text-[0.9rem] leading-[1.7] text-white/75 m-0">
        {(project.stack || []).join(" · ")}
      </p>
    </div>

    <div className="flex flex-wrap gap-4 mt-8 pt-4 border-t border-white/[0.08]">
      {project.repoLink && (
        <a
          href={project.repoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 py-2.5 px-6 rounded-full font-lato text-sm font-light no-underline transition-colors duration-200 text-white/85 bg-transparent border border-white/20 hover:border-[#e7d7b9] hover:text-[#e7d7b9]"
        >
          <FiGithub /> Repositorio
        </a>
      )}
      {project.demoLink && (
        <a
          href={project.demoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 py-2.5 px-6 rounded-full font-lato text-sm font-normal no-underline transition-colors duration-200 text-[#060606] bg-[#e7d7b9] hover:bg-[#f2e6cf]"
        >
          <FiExternalLink /> Demo / Video
        </a>
      )}
    </div>
  </div>
);

export default ModalInfo;
