const FooterBrand = () => (
  <div className="max-[768px]:flex max-[768px]:flex-col max-[768px]:items-start">
    <a
      href="#inicio"
      className="font-lora text-[1.6rem] font-medium text-white no-underline tracking-[0.03em] inline-block mb-3 transition-opacity duration-300 hover:opacity-90"
    >
      Mayra<span className="italic font-normal text-[#e7d7b9]">.dev</span>
    </a>
    <p className="font-lato font-light text-white/70 text-[0.94rem] leading-relaxed max-w-[340px] m-0 max-[768px]:max-w-full">
      Desarrolladora Full Stack dedicada a crear soluciones web elegantes y escalables.
    </p>
  </div>
);

export default FooterBrand;
