import hospitalVideo from "../assets/Hospital - Admi.mp4";
import upcVideo from "../assets/upc - gestion.mp4";

export const PROJECTS_SECTION = {
  title: "Proyectos realizados",
  subtitle:
    "Algunos de los sistemas web en los que trabajé recientemente. Podés ver su funcionamiento real en cada video.",
};

export const PROJECTS_LIST = [
  {
    id: "hospital-turnos",
    title: "Gestor de Turnos Hospitalarios",
    meta: "2026 · Salud y administración",
    videoSrc: hospitalVideo,
    videoTitle: "Demostración del sistema Gestor de Turnos Hospitalarios",
    description:
      "Plataforma web para la gestión y reserva de turnos médicos, pensada para centralizar pacientes, especialistas, especialidades y agendas en un solo lugar.",
    highlights: [
      "Reserva y organización de turnos médicos con agendas centralizadas.",
      "Panel administrativo para gestionar pacientes, profesionales y especialidades.",
      "Flujos de uso simples para agilizar la carga diaria y evitar errores.",
    ],
    whatsappUrl:
      "https://wa.me/543549571362?text=Hola%20Mayra%2C%20vi%20el%20Gestor%20de%20Turnos%20Hospitalarios%20en%20tu%20portafolio%20y%20me%20interesa%20algo%20similar.",
    ctaLabel: "Consultar por un proyecto similar",
  },
  {
    id: "foro-upc",
    title: "ForoUPC – Noticias y Resoluciones",
    meta: "2026 · Universidad Provincial de Córdoba",
    videoSrc: upcVideo,
    videoTitle: "Demostración del sistema ForoUPC de noticias y resoluciones",
    description:
      "Plataforma web institucional para la publicación, consulta y gestión de noticias y resoluciones de la Universidad Provincial de Córdoba.",
    highlights: [
      "Publicación y administración ordenada de noticias y resoluciones institucionales.",
      "Acceso seguro con roles y permisos diferenciados para cada usuario.",
      "Navegación clara y coherente diseñada junto al equipo y validada con el cliente.",
    ],
    whatsappUrl:
      "https://wa.me/543549571362?text=Hola%20Mayra%2C%20vi%20el%20sistema%20ForoUPC%20en%20tu%20portafolio%20y%20me%20interesa%20consultar%20por%20un%20proyecto%20similar.",
    ctaLabel: "Consultar por un proyecto similar",
  },
];
