import { useState } from "react";
import { FiMenu, FiX, FiArrowRight } from "react-icons/fi";
import { NAVIGATION_LINKS, PROFILE_INFO } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";
import logo from "../../assets/logo.png";

const SECTION_IDS = NAVIGATION_LINKS.map((link) => link.href.replace("#", ""));

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { activeId, scrolled } = useActiveSection(SECTION_IDS);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-sapphire-soft/50 bg-white/85 shadow-xs backdrop-blur-[10px]"
          : "border-sapphire-soft/30 bg-white"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a
          href="#inicio"
          aria-label={`Inicio - ${PROFILE_INFO.name}`}
          className="inline-flex items-center transition opacity-95 hover:opacity-100"
        >
          <img
            src={logo}
            alt={`Logo de ${PROFILE_INFO.name}`}
            className="h-8 w-auto object-contain"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAVIGATION_LINKS.map((link) => {
            const isActive = activeId === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition ${
                  isActive
                    ? "text-sapphire-deep after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:bg-sapphire"
                    : "text-sapphire-slate hover:text-sapphire-deep"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-lg bg-sapphire px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-sapphire/20 transition hover:bg-sapphire-deep"
          >
            Cotizar proyecto
            <FiArrowRight className="h-4 w-4" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex items-center justify-center rounded-lg p-2 text-sapphire-slate transition hover:bg-sapphire-soft/20 hover:text-sapphire-night md:hidden"
        >
          {menuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-sapphire-soft/40 bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {NAVIGATION_LINKS.map((link) => {
              const isActive = activeId === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-sapphire-soft/25 text-sapphire-deep"
                      : "text-sapphire-slate hover:bg-sapphire-soft/15 hover:text-sapphire-night"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contacto"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-sapphire px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sapphire-deep"
            >
              Cotizar proyecto
              <FiArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
