import { useState } from "react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiCopy,
  FiCheck,
  FiArrowUpRight,
  FiChevronDown,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { CONTACT_SECTION } from "../../data/contact";
import { PROFILE_INFO } from "../../data/profile";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import Reveal from "../ui/Reveal";

export default function ContactSection() {
  const { copied, copy } = useCopyToClipboard();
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

  const handleCopyEmail = async () => {
    const success = await copy(PROFILE_INFO.email);
    if (!success) {
      window.location.href = `mailto:${PROFILE_INFO.email}`;
    }
  };

  return (
    <section
      id="contacto"
      className="border-b border-sapphire-soft/40 bg-sapphire-bg py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-sapphire-night sm:text-4xl">
            {CONTACT_SECTION.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-sapphire-slate sm:text-lg">
            {CONTACT_SECTION.subtitle}
          </p>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-12">
          <Reveal className="h-full min-w-0 lg:col-span-7">
            <form
              onSubmit={handleWhatsAppSubmit}
              className="flex h-full flex-col justify-between rounded-2xl border border-sapphire-soft/60 bg-white p-5 shadow-sm shadow-sapphire-muted/10 sm:p-8"
            >
              <div>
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
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-sapphire px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-sapphire/25 transition hover:bg-sapphire-deep sm:px-6 sm:py-3.5"
                >
                  <FaWhatsapp className="h-4 w-4 shrink-0" />
                  Enviar por WhatsApp
                  <FiArrowUpRight className="h-4 w-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={handleEmailSubmit}
                  className="inline-flex items-center gap-2 rounded-full border border-sapphire-soft bg-white px-5 py-3 text-sm font-semibold text-sapphire-night transition hover:border-sapphire-muted hover:bg-sapphire-soft/15 sm:px-6 sm:py-3.5"
                >
                  <FiMail className="h-4 w-4 shrink-0 text-sapphire" />
                  Enviar por email
                </button>
              </div>
            </form>
          </Reveal>

          <Reveal delay={140} className="h-full min-w-0 lg:col-span-5">
            <div className="flex h-full flex-col justify-center rounded-2xl border border-sapphire-soft/60 bg-white p-5 shadow-sm shadow-sapphire-muted/10 sm:p-8">
              <div>
                <h3 className="font-display text-lg font-semibold text-sapphire-night">
                  Canales directos
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sapphire-slate">
                  Si preferís, podés escribirme directo por cualquiera de estos
                  medios.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-sapphire-soft/50 bg-sapphire-bg px-3.5 py-3">
                    <a
                      href={`mailto:${PROFILE_INFO.email}`}
                      className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-sapphire-night transition hover:text-sapphire"
                    >
                      <FiMail className="h-4 w-4 shrink-0 text-sapphire" />
                      <span className="truncate">{PROFILE_INFO.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copiar correo electrónico"
                      className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-sapphire-muted transition hover:bg-white hover:text-sapphire-deep"
                    >
                      {copied ? (
                        <>
                          <FiCheck className="h-3.5 w-3.5 text-sapphire" />
                          <span className="text-sapphire">Copiado</span>
                        </>
                      ) : (
                        <>
                          <FiCopy className="h-3.5 w-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={PROFILE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl border border-sapphire-soft/50 bg-sapphire-bg px-3.5 py-3 text-sm font-medium text-sapphire-night transition hover:border-sapphire-muted hover:bg-sapphire-soft/20 hover:text-sapphire-deep"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 truncate">
                      <FiPhone className="h-4 w-4 shrink-0 text-sapphire" />
                      <span className="truncate">{PROFILE_INFO.phoneDisplay}</span>
                    </span>
                    <span className="shrink-0 text-xs font-semibold text-sapphire">
                      WhatsApp →
                    </span>
                  </a>

                  <div className="flex items-center gap-2.5 px-1 pt-2 text-xs text-sapphire-muted">
                    <FiMapPin className="h-3.5 w-3.5 shrink-0 text-sapphire" />
                    <span>{PROFILE_INFO.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
