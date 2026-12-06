import { useState } from "react";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import { NAVIGATION_LINKS, PROFILE_INFO } from "../../data/profile";
import logo from "../../assets/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sapphire-soft/40 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-sapphire-night transition hover:text-sapphire"
        >
          <img
            src={logo}
            alt={`Logo de ${PROFILE_INFO.name}`}
            className="h-9 w-auto object-contain"
          />
          <span>
            {PROFILE_INFO.name}
            <span className="text-sapphire">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAVIGATION_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-sapphire-slate transition hover:text-sapphire-deep"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${PROFILE_INFO.email}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-sapphire-soft/25 px-4 py-2 text-sm font-semibold text-sapphire-deep ring-1 ring-sapphire-soft transition hover:bg-sapphire-soft/45"
          >
            Hablemos
            <FiArrowUpRight className="h-4 w-4" />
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
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-sapphire-slate transition hover:bg-sapphire-soft/20 hover:text-sapphire-night"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`mailto:${PROFILE_INFO.email}`}
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-sapphire px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sapphire-deep"
            >
              Hablemos
              <FiArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
