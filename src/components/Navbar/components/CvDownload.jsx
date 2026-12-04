import { CvIcon } from "../icons";

const CvDownload = () => (
  <div className="cv-download">
    <a
      href="/CV_MAYRA_YAZMIN_MOYANO.pdf"
      download="CV_MAYRA_YAZMIN_MOYANO.pdf"
      aria-label="Descargar CV"
      title="Descargar mi CV"
      className="flex items-center justify-center text-white/75 transition-all duration-300 hover:text-[#e7d7b9] hover:-translate-y-0.5"
    >
      <CvIcon />
    </a>
  </div>
);

export default CvDownload;