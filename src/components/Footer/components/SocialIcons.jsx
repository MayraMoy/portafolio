import { footerSocialLinks } from "../data/footerSocialLinks";

const SocialIcons = () => (
  <div className="max-[768px]:flex max-[768px]:flex-col max-[768px]:items-start">
    <h4 className="font-lora text-[1.08rem] font-normal text-[#e7d7b9] mb-5 m-0">
      Conectemos
    </h4>
    <div className="flex gap-3.5 max-[768px]:w-full max-[768px]:justify-start">
      {footerSocialLinks.map(({ id, href, label, Icon }) => {
        const IconComponent = Icon;

        return (
          <a
            key={id}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="w-10 h-10 rounded-full bg-white/[0.02] border border-white/15 flex items-center justify-center text-white/75 transition-all duration-300 hover:border-[#e7d7b9] hover:text-[#e7d7b9] hover:bg-[#e7d7b9]/10 hover:-translate-y-0.5"
          >
            <IconComponent width={18} height={18} />
          </a>
        );
      })}
    </div>
  </div>
);

export default SocialIcons;
