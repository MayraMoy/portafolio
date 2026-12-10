import systemsMockup from "../assets/mockups (2).webp";
import websitesMockup from "../assets/mockups.webp";

export const SERVICES_SECTION = {
  title: "Servicios pensados para tu negocio",
  subtitle:
    "Soluciones web claras y a medida para emprendedores, pymes, profesionales e instituciones. Cada proyecto se presupuesta según tus objetivos y necesidades.",
  ctaPrompt: "¿Tenés otra necesidad o querés evaluar qué opción te conviene?",
  ctaLabel: "Pedir presupuesto a medida",
  ctaWhatsappUrl:
    "https://wa.me/543549571362?text=Hola%20Mayra%2C%20quisiera%20pedir%20un%20presupuesto%20a%20medida%20para%20un%20proyecto%20web.",
};

export const SERVICES_LIST = [
  {
    id: "custom-systems",
    title: "Sistemas y aplicaciones web a medida",
    imageSrc: systemsMockup,
    imageAlt: "Sistema web institucional visualizado en un teléfono móvil",
    description:
      "Ideal para clínicas, instituciones y empresas que necesitan ordenar su operación diaria y dejar atrás planillas o procesos manuales.",
    highlights: [
      "Gestión de turnos, clientes, agendas o contenido en un solo lugar.",
      "Accesos seguros con permisos diferenciados para cada área.",
      "Diseño simple para trabajar cómodo desde cualquier dispositivo.",
    ],
    ctaLabel: "Consultar por un sistema",
    whatsappUrl:
      "https://wa.me/543549571362?text=Hola%20Mayra%2C%20me%20interesa%20consultar%20por%20un%20sistema%20web%20a%20medida.",
  },
  {
    id: "websites-landing",
    title: "Sitios web profesionales y landing pages",
    imageSrc: websitesMockup,
    imageAlt: "Sitio web comercial visualizado en un teléfono móvil",
    description:
      "Pensado para emprendedores, negocios locales y profesionales independientes que buscan generar confianza y recibir más consultas.",
    highlights: [
      "Diseño claro y adaptable a celulares, tablets y computadoras.",
      "Estructura enfocada en mostrar tu propuesta y facilitar el contacto.",
      "Carga rápida con conexión directa a WhatsApp, email y redes.",
    ],
    ctaLabel: "Consultar por mi sitio web",
    whatsappUrl:
      "https://wa.me/543549571362?text=Hola%20Mayra%2C%20me%20interesa%20consultar%20por%20un%20sitio%20web%20o%20landing%20page.",
  },
];
