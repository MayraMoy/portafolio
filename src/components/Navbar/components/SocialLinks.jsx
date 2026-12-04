import { socialLinks } from "../data/socialLinks";

const SocialLinks = () => {
  return (
    <div className="flex gap-[1.1rem] items-center">
      {socialLinks.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.title}
          className="flex items-center justify-center text-white/75 no-underline transition-all duration-300 hover:text-[#e7d7b9] hover:-translate-y-0.5 [&_svg]:w-[18px] [&_svg]:h-[18px] [&_svg]:fill-current"
        >
          <item.Icon />
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;