const SkillCategoryCard = ({ title, skills }) => (
  <div className="flex flex-col gap-1.5">
    <h4 className="font-lora text-[#e7d7b9] text-[1.18rem] font-normal m-0">
      {title}
    </h4>

    <p className="font-lato font-normal text-[1rem] leading-[1.8] text-white/85 m-0">
      {skills.join(" · ")}
    </p>
  </div>
);

export default SkillCategoryCard;
