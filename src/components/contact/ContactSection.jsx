import { useState } from "react";
import { FiMail, FiArrowRight, FiChevronDown } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { CONTACT_SECTION } from "../../data/contact";
import { PROFILE_INFO } from "../../data/profile";
import Reveal from "../ui/Reveal";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState(
    CONTACT_SECTION.projectTypes[0]
  );
  const [message, setMessage] = useState("");

  const buildComposedMessage = () => {
    const sender = name.trim() ? `Soy ${name.trim()}. ` : "";
    const detail = message.trim()
      ? message.trim()
      : "Me gustaría recibir más información y un presupuesto orientativo.";
    return `Hola Mayra, ${sender}te escribo por: ${projectType}.\n\n${detail}`;
  };

  const resetForm = () => {
    setName("");
    setProjectType(CONTACT_SECTION.projectTypes[0]);
    setMessage("");
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(buildComposedMessage());
    window.open(
      `https://wa.me/543549571362?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
    resetForm();
  };

  const handleEmailSubmit = () => {
    const subject = encodeURIComponent(`Consulta: ${projectType}`);
    const body = encodeURIComponent(buildComposedMessage());
    window.location.href = `mailto:${PROFILE_INFO.email}?subject=${subject}&body=${body}`;
    resetForm();
  };

  return (
    <section
      id="contacto"
      className="border-b border-sapphire-soft/40 bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <h2 className="font-poppins text-3xl font-bold tracking-tight text-sapphire-night sm:text-4xl">
            {CONTACT_SECTION.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-sapphire-slate sm:text-lg">
            {CONTACT_SECTION.subtitle}
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-10 sm:mt-12">
          <form
            onSubmit={handleWhatsAppSubmit}
            className="rounded-2xl border border-sapphire-soft/45 bg-white p-5 shadow-[0_18px_45px_rgba(38,43,64,0.08)] sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-semibold text-sapphire-night"
                >
                  Tu nombre
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Laura Gómez"
                  className="mt-2 w-full rounded-xl border border-sapphire-soft/70 bg-sapphire-bg/50 px-4 py-3 text-sm text-sapphire-night placeholder:text-sapphire-muted/70 focus:border-sapphire focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-sm font-semibold text-sapphire-night"
                >
                  ¿Qué estás buscando?
                </label>
                <div className="relative mt-2">
                  <select
                    id="contact-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-sapphire-soft/70 bg-sapphire-bg/50 py-3 pr-11 pl-4 text-sm text-sapphire-night focus:border-sapphire focus:bg-white focus:outline-none"
                  >
                    {CONTACT_SECTION.projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <FiChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-sapphire-muted"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-sm font-semibold text-sapphire-night"
              >
                Contame brevemente tu idea
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ej. Necesito un sistema para organizar turnos de mi consultorio o una web para mostrar mis servicios..."
                className="mt-2 w-full resize-none rounded-xl border border-sapphire-soft/70 bg-sapphire-bg/50 px-4 py-3 text-sm text-sapphire-night placeholder:text-sapphire-muted/70 focus:border-sapphire focus:bg-white focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-sapphire px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-sapphire/20 transition hover:bg-sapphire-deep sm:px-6 sm:py-3.5"
              >
                <FaWhatsapp className="h-4 w-4 shrink-0" />
                Enviar por WhatsApp
                <FiArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={handleEmailSubmit}
                className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-sapphire-soft bg-white px-5 py-3 text-sm font-semibold text-sapphire-deep transition hover:border-sapphire hover:bg-[#F5F8FD] sm:px-6 sm:py-3.5"
              >
                <FiMail className="h-4 w-4 shrink-0 text-sapphire" />
                Enviar por email
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
