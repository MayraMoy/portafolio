const ContactCard = ({
  title,
  subtitle,
  icon,
  href,
  onClick,
  isCopied = false,
  type = "link",
}) => {
  const baseClasses =
    "group relative flex items-center gap-5 w-full px-7 py-6 rounded-2xl border transition-all duration-300 ease-out hover:-translate-y-1 text-left";

  const borderClasses = isCopied
    ? "border-[#e7d7b9]/60 bg-[#e7d7b9]/[0.06]"
    : "border-white/[0.1] bg-white/[0.02] hover:border-[#e7d7b9]/45 hover:bg-white/[0.035]";

  const iconContainerClasses = `w-14 h-14 shrink-0 rounded-full flex items-center justify-center border transition-all duration-300 ${
    isCopied
      ? "bg-[#e7d7b9] text-[#060606] border-[#e7d7b9]"
      : "bg-transparent text-[#e7d7b9] border-white/15 group-hover:border-[#e7d7b9] group-hover:bg-[#e7d7b9]/10"
  }`;

  const content = (
    <>
      <div className={iconContainerClasses}>{icon}</div>
      <div className="flex flex-col gap-0.5">
        <h3 className="font-lora text-[1.28rem] font-normal text-white m-0">
          {title}
        </h3>
        <p
          className={`font-lato text-[0.92rem] font-normal m-0 transition-colors duration-300 ${
            isCopied ? "text-[#e7d7b9]" : "text-white/70"
          }`}
        >
          {subtitle}
        </p>
      </div>
    </>
  );

  if (type === "button") {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${baseClasses} ${borderClasses} cursor-pointer outline-none`}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} ${borderClasses} no-underline`}
    >
      {content}
    </a>
  );
};

export default ContactCard;
