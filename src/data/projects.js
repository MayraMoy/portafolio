import hospitalVideo from "../assets/Hospital - Admi.mp4";
import upcVideo from "../assets/upc - gestion.mp4";
import inmobiliariaVideo from "../assets/inmobiliaria.mp4";

export const PROJECTS_SECTION = {
  title: "Proyectos realizados",
  subtitle:
    "Algunos de los sitios y sistemas web en los que trabajé recientemente. Recorré el carrusel para ver cada proyecto en funcionamiento.",
};

export const PROJECTS_LIST = [
  {
    id: "hospital-turnos",
    title: "Gestor de Turnos Hospitalarios",
    meta: "2026 · Salud y administración",
    browserUrl: "app / gestor-de-turnos",
    videoSrc: hospitalVideo,
    videoTitle: "Demostración del sistema Gestor de Turnos Hospitalarios",
    summary:
      "Sistema web desarrollado para centralizar pacientes, especialistas, especialidades y agendas médicas en un solo panel ordenado y fácil de usar.",
    ctaLabel: "Consultar por un proyecto similar",
    whatsappUrl:
      "https://wa.me/543549571362?text=Hola%20Mayra%2C%20vi%20el%20Gestor%20de%20Turnos%20Hospitalarios%20en%20tu%20portafolio%20y%20me%20interesa%20algo%20similar.",
  },
  {
    id: "foro-upc",
    title: "ForoUPC – Noticias y Resoluciones",
    meta: "2026 · Universidad Provincial de Córdoba",
    browserUrl: "portal / foro-upc",
    videoSrc: upcVideo,
    videoTitle: "Demostración del sistema ForoUPC de noticias y resoluciones",
    summary:
      "Plataforma web institucional para publicar, organizar y gestionar noticias y resoluciones oficiales con accesos diferenciados por rol.",
    ctaLabel: "Consultar por un proyecto similar",
    whatsappUrl:
      "https://wa.me/543549571362?text=Hola%20Mayra%2C%20vi%20el%20sistema%20ForoUPC%20en%20tu%20portafolio%20y%20me%20interesa%20algo%20similar.",
  },
  {
    id: "estudio-inmobiliario",
    title: "Estudio Inmobiliario",
    meta: "2026 · Sitio web inmobiliario",
    browserUrl: "web / estudio-inmobiliario",
    videoSrc: inmobiliariaVideo,
    videoTitle: "Demostración del sitio web para Estudio Inmobiliario",
    summary:
      "Sitio web comercial diseñado para exhibir propiedades con claridad, adaptarse a cualquier dispositivo y facilitar consultas directas.",
    ctaLabel: "Consultar por un proyecto similar",
    whatsappUrl:
      "https://wa.me/543549571362?text=Hola%20Mayra%2C%20vi%20el%20sitio%20web%20de%20Estudio%20Inmobiliario%20en%20tu%20portafolio%20y%20me%20interesa%20algo%20similar.",
  },
];
