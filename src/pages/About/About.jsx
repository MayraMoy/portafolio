import florThree from "../../assets/flores/flor2.webp";
import AboutHeader from "./components/AboutHeader";
import EducationSection from "./components/EducationSection";
import SkillsSection from "./components/SkillsSection";

const About = () => {
  return (
    <section
      id="sobre-mi"
      className="relative overflow-hidden bg-[#060606] text-white font-lato px-[5%] pt-[148px] pb-[110px] max-[768px]:px-[6%] max-[768px]:pt-[124px] max-[768px]:pb-[80px] max-[480px]:px-[4%] max-[480px]:pt-[112px] max-[480px]:pb-[60px]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0"
      >
        <img
          src={florThree}
          alt=""
          loading="lazy"
          className="absolute -bottom-6 right-[3%] w-[160px] sm:w-[230px] h-auto opacity-[0.18]"
        />
      </div>

      <div className="relative z-[2] max-w-[1280px] mx-auto">
        <AboutHeader />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <EducationSection />
          <SkillsSection />
        </div>
      </div>
    </section>
  );
};

export default About;
