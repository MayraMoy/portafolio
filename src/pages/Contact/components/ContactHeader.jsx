const ContactHeader = ({ title, subtitle }) => (
  <div className="mb-12 text-left">
    <h2 className="font-lora font-normal uppercase text-[clamp(2.8rem,6vw,5rem)] text-white leading-[0.98] tracking-[0.03em] m-0">
      {title}
    </h2>
    <p className="mt-6 font-lato text-[clamp(0.95rem,1.4vw,1.1rem)] font-normal tracking-[0.02em] leading-[1.75] text-white/75 max-w-[58ch]">
      {subtitle}
    </p>
  </div>
);

export default ContactHeader;
