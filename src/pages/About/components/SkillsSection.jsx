import { skillCategories } from "../data/skillCategories";
import SkillCategoryCard from "./SkillCategoryCard";

const SkillsSection = () => (
  <div>
    <h3 className="font-lora text-[clamp(1.5rem,2.2vw,1.9rem)] font-normal text-white pb-3.5 mb-7 border-b border-white/15 tracking-[0.01em]">
      Stack Principal
    </h3>

    <div className="flex flex-col gap-7">
      {skillCategories.map(({ id, title, skills }) => (
        <SkillCategoryCard key={id} title={title} skills={skills} />
      ))}
    </div>
  </div>
);

export default SkillsSection;
