import { FiMail, FiPhone, FiMapPin, FiCopy, FiCheck } from "react-icons/fi";
import { PROFILE_INFO } from "../../data/profile";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import programadorImg from "../../assets/programador.webp";

export default function HeroContactCard() {
  const { copied, copy } = useCopyToClipboard();

  const handleCopyEmail = async () => {
    const success = await copy(PROFILE_INFO.email);
    if (!success) {
      window.location.href = `mailto:${PROFILE_INFO.email}`;
    }
  };

  return (
    <div className="min-w-0">
      <div className="overflow-hidden rounded-2xl border border-sapphire-soft/60 bg-white shadow-lg shadow-sapphire-muted/10">
        <div className="relative h-44 w-full overflow-hidden sm:h-52">
          <img
            src={programadorImg}
            alt="Espacio de trabajo y desarrollo web"
            className="h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sapphire-night/35 via-transparent to-transparent" />
          <span className="absolute right-4 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-sapphire-deep shadow-sm backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-sapphire" />
            Disponible
          </span>
        </div>

        <div className="p-5 sm:p-7">
          <h2 className="font-display text-lg font-semibold text-sapphire-night">
            Cómo encontrarme
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-sapphire-slate">
            ¿Tenés una idea o necesitás ayuda con tu web o sistema? Escribime
            directo y lo conversamos sin compromiso.
          </p>

          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between gap-2 rounded-xl border border-sapphire-soft/50 bg-sapphire-bg px-3.5 py-2.5">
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
              className="flex items-center justify-between gap-2 rounded-xl border border-sapphire-soft/50 bg-sapphire-bg px-3.5 py-2.5 text-sm font-medium text-sapphire-night transition hover:border-sapphire-muted hover:bg-sapphire-soft/20 hover:text-sapphire-deep"
            >
              <span className="flex min-w-0 items-center gap-2.5 truncate">
                <FiPhone className="h-4 w-4 shrink-0 text-sapphire" />
                <span className="truncate">{PROFILE_INFO.phoneDisplay}</span>
              </span>
              <span className="shrink-0 text-xs font-semibold text-sapphire">
                WhatsApp →
              </span>
            </a>

            <div className="flex items-center gap-2.5 px-1 pt-1 text-xs text-sapphire-muted">
              <FiMapPin className="h-3.5 w-3.5 shrink-0 text-sapphire" />
              <span>{PROFILE_INFO.location}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
