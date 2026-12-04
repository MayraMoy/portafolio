import { footerNavLinks } from "../data/footerNavLinks";

const FooterNav = () => (
  <div className="max-[768px]:flex max-[768px]:flex-col max-[768px]:items-start">
    <h4 className="font-lora text-[1.08rem] font-normal text-[#e7d7b9] mb-5 m-0">
      Navegación
    </h4>
    <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
      {footerNavLinks.map(({ id, label, href }) => (
        <li key={id}>
          <a
            href={href}
            className="font-lato font-light text-white/70 no-underline text-[0.92rem] transition-colors duration-200 hover:text-[#e7d7b9]"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default FooterNav;
