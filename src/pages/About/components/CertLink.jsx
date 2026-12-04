import { FiArrowUpRight } from "react-icons/fi";

const CertLink = ({ href, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 text-white/90 border border-white/20 rounded-full px-3.5 py-1.5 font-lato text-[0.88rem] font-normal no-underline transition-colors duration-200 hover:text-[#e7d7b9] hover:border-[#e7d7b9]/60"
  >
    {label}
    <FiArrowUpRight className="text-[0.85rem] opacity-80" />
  </a>
);

export default CertLink;
