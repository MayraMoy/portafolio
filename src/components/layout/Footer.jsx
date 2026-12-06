import { PROFILE_INFO } from "../../data/profile";
import logo from "../../assets/logo.png";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-left sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt={`Logo de ${PROFILE_INFO.name}`}
            className="h-8 w-auto shrink-0 object-contain"
          />
          <div>
            <p className="font-display text-sm font-semibold text-sapphire-night">
              {PROFILE_INFO.name}
            </p>
            <p className="text-xs text-sapphire-muted">
              {PROFILE_INFO.role} · {PROFILE_INFO.location}
            </p>
          </div>
        </div>

        <p className="whitespace-nowrap text-xs text-sapphire-muted">
          © {year} {PROFILE_INFO.name}
        </p>
      </div>
    </footer>
  );
}
