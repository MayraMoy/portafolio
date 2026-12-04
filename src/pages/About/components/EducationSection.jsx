import { useState } from "react";
import { educationTimeline } from "../data/education";
import { certifications } from "../data/certifications";
import CertLink from "./CertLink";

const EducationSection = () => {
  const [showCerts, setShowCerts] = useState(false);

  return (
    <div>
      <h3 className="font-lora text-[clamp(1.5rem,2.2vw,1.9rem)] font-normal text-white pb-3.5 mb-7 border-b border-white/15 tracking-[0.01em]">
        Formación
      </h3>

      <div className="flex flex-col gap-7">
        {educationTimeline.map((item) => (
          <div key={item.id} className="flex flex-col gap-1.5">
            <h4 className="font-lora text-white text-[1.18rem] font-medium m-0">
              {item.title}
            </h4>

            {item.institution && (
              <p className="font-lato font-normal text-white/85 text-[1rem] m-0">
                {item.institution}
              </p>
            )}
            {item.date && (
              <span className="font-lato uppercase tracking-[0.08em] text-[#e7d7b9] text-[0.88rem] font-normal mt-0.5">
                {item.date}
              </span>
            )}
          </div>
        ))}

        <div className="pt-2">
          <button
            type="button"
            onClick={() => setShowCerts((prev) => !prev)}
            aria-expanded={showCerts}
            className="inline-flex items-center gap-2 bg-transparent border-0 p-0 cursor-pointer font-lato text-[0.96rem] font-normal text-[#e7d7b9] hover:text-white transition-colors duration-200"
          >
            <span>
              Ver certificaciones complementarias ({certifications.length})
            </span>
            <span aria-hidden="true" className="text-lg leading-none">
              {showCerts ? "−" : "+"}
            </span>
          </button>

          {showCerts && (
            <div className="flex flex-wrap gap-2.5 mt-4">
              {certifications.map((cert) => (
                <CertLink key={cert.id} href={cert.href} label={cert.label} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EducationSection;
