import florTwo from "../../assets/flores/flor2.webp";
import ContactHeader from "./components/ContactHeader";
import ContactCard from "./components/ContactCard";
import { useCopyEmail } from "./hooks/useCopyEmail";
import { contactHeaderData, socialLinks } from "./data/contactData";

const Contact = () => {
  const { copied, copyEmail } = useCopyEmail();

  return (
    <section
      id="contacto"
      className="relative overflow-hidden w-full box-border bg-[#060606] text-white font-lato px-[5%] pt-[148px] pb-[120px] max-[768px]:px-[6%] max-[768px]:pt-[124px] max-[768px]:pb-[80px] max-[480px]:px-[4%] max-[480px]:pt-[112px] max-[480px]:pb-[60px] scroll-mt-[100px]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0"
      >
        <img
          src={florTwo}
          alt=""
          loading="lazy"
          className="absolute -bottom-4 right-[3%] w-[140px] sm:w-[190px] h-auto opacity-[0.16]"
        />
      </div>

      <div className="relative z-[2] max-w-[1280px] mx-auto w-full">
        <ContactHeader
          title={contactHeaderData.title}
          subtitle={contactHeaderData.subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[760px]">
          <ContactCard
            type="button"
            title="Email"
            subtitle={copied ? "¡Email copiado!" : "Copiar dirección de correo"}
            isCopied={copied}
            onClick={copyEmail}
            icon={
              copied ? (
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              )
            }
          />

          {socialLinks.map((link) => (
            <ContactCard
              key={link.id}
              type={link.type}
              title={link.title}
              subtitle={link.subtitle}
              href={link.href}
              icon={
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
