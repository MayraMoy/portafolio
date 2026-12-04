import gestionHoras from "../../../assets/images/gestionhoras.webp";
import sistemaNoticias from "../../../assets/images/sistemaNoticias.webp";
import gestionTurnos from "../../../assets/images/gestionTurnos.webp";
import economiaCircular from "../../../assets/images/ecoCircular.webp";

export const projectsData = [

        {
    title: "Sistema de Gestión de Turnos Hospitalarios",
    role: "Desarrolladora Full Stack | 2026",
    description: "Sistema web para la administración y asignación de turnos médicos, orientado a organizar la atención hospitalaria y optimizar la gestión de agendas de los profesionales.",
    longDescription: "Desarrollo de una aplicación web para digitalizar la gestión de turnos hospitalarios. El sistema permite al personal administrativo asignar fechas y horarios de atención a los especialistas, gestionar sus agendas y consultar los turnos programados. Se contemplan diferentes reglas de asignación según la especialidad y la disponibilidad de los profesionales, buscando organizar la demanda de atención y facilitar el trabajo administrativo.",
    features: [
        "Se desarrolla un sistema de gestión de agendas que permite al personal administrativo asignar turnos a los profesionales médicos.",
        "Se implementa un panel de control para consultar los turnos programados del día y facilitar el seguimiento de la actividad hospitalaria.",
        "Se contemplan diferentes anticipaciones para la asignación de turnos según el tipo de atención médica.",
        "Se permite gestionar horarios fijos y variables para adaptarse a las distintas modalidades de atención de los profesionales.",
        "Se utiliza PostgreSQL como sistema de gestión de base de datos relacional y Prisma ORM para la interacción con los datos.",
        "Se desarrolla una API REST con Node.js y Express para gestionar la comunicación entre el frontend y el backend."
    ],
    stack: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "Prisma ORM",
        "PostgreSQL",
        "REST API"
    ],
    images: [gestionTurnos],
    repoLink: "",
    demoLink: ""
},

{
    title: "ForoUPC | Sistema de Noticias y Resoluciones",
    role: "Desarrolladora Full Stack | 2026",
    description: "Plataforma web institucional para la publicación, consulta y gestión de noticias y resoluciones, con acceso diferenciado según el rol de cada usuario.",
    longDescription: "Desarrollo de una aplicación web destinada a centralizar la comunicación institucional mediante la publicación de noticias y resoluciones. La plataforma permite a los visitantes consultar información reciente y acceder al contenido completo mediante autenticación. Incorpora gestión de usuarios y permisos, administración de publicaciones, categorías, etiquetas y comentarios, con funcionalidades diferenciadas para administradores y personal escolar. El proyecto utiliza una arquitectura desacoplada, con frontend y backend independientes que se comunican mediante una API REST.",
    features: [
        "Se implementa un sistema de autenticación mediante JWT para gestionar el acceso de los usuarios.",
        "Se incorporan roles de ADMINISTRADOR y PERSONAL_ESCOLAR para controlar el acceso a las funcionalidades de gestión.",
        "Los visitantes pueden consultar noticias y resoluciones recientes mediante vistas resumidas.",
        "Se desarrolla la gestión de noticias y resoluciones, incluyendo operaciones de creación, consulta, actualización y eliminación.",
        "Se incorporan categorías y etiquetas para organizar y clasificar las publicaciones institucionales.",
        "Se implementa la gestión de comentarios con acceso restringido según los permisos de usuario.",
        "Se utiliza Cloudinary para la gestión de imágenes y archivos.",
    ],
    stack: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "Spring Data JPA",
        "Hibernate",
        "MySQL",
        "Maven",
        "JWT",
        "React",
        "Vite",
        "JavaScript",
        "Cloudinary",
        "REST API"
    ],
    images: [sistemaNoticias],
    repoLink: "",
    demoLink: "https://upcfrontend-nine.vercel.app/"
},

        {
            title: "Sistema Web para el Registro y Seguimiento de Horas de Práctica Técnica",
            role: "Desarrollador Backend | Jun 2026 - Presente",
            description: "Plataforma web para digitalizar el registro, validación y seguimiento de horas técnicas en instituciones educativas.",
            longDescription: "Desarrollo de una aplicación web orientada a reemplazar el proceso manual de registro de horas técnicas mediante una solución centralizada. El sistema permite a los estudiantes registrar sus actividades, a los docentes validar las horas realizadas y a la institución realizar un seguimiento del progreso de cada alumno.",
            features: [
                "Se utiliza una API REST para separar el frontend del backend y facilitar futuras integraciones.",
                "Se utiliza una base de datos relacional porque el sistema maneja entidades relacionadas que requieren integridad entre sus datos.",
                "Se implementa una arquitectura por capas para separar responsabilidades y facilitar el mantenimiento del proyecto.",
                "Se utilizan DTOs y Mappers para desacoplar las entidades de la API y controlar la información expuesta."
            ],
            stack: [
                "Java",
                "Spring Boot",
                "Spring Data JPA",
                "Hibernate",
                "MySQL",
                "Maven",
                "Lombok",
                "REST API"
            ],
            images: [gestionHoras],
            repoLink: "https://github.com/MayraMoy/tecnica.git",
            demoLink: ""
        },
        {
            title: "Plataforma de Economía Circular",
            role: "Desarrolladora Full Stack | Septiembre 2025 – Diciembre 2025 · Scrum Master | Julio 2026 – Presente · Córdoba, Argentina",
            description: "Plataforma web comunitaria que facilita el intercambio, reutilización y recuperación de materiales, conectando a personas interesadas en darles una nueva utilidad a recursos que ya no necesitan.",
            longDescription: "Proyecto orientado a promover la economía circular mediante una plataforma web donde los usuarios pueden publicar y gestionar materiales disponibles para intercambio o reutilización. Participé en el desarrollo Full Stack de la aplicación, trabajando en el frontend, backend y gestión de datos. También participé en el desarrollo de funcionalidades de autenticación, gestión de usuarios y roles, publicaciones, validación de materiales y contenidos educativos. Actualmente desempeño el rol de Scrum Master, facilitando la organización del equipo, el seguimiento del trabajo y la coordinación del desarrollo.",
            features: [
                "La plataforma incorpora autenticación y gestión de roles para controlar el acceso a las diferentes funcionalidades según los permisos de cada usuario.",
                "Los materiales publicados son sometidos a validaciones para verificar que cumplan con los criterios definidos por la plataforma.",
                "Las imágenes de las publicaciones se gestionan mediante Cloudinary para facilitar su almacenamiento y visualización.",
                "El frontend se comunica con el backend mediante una API REST desarrollada con Node.js y Express.",
                "Se utiliza MongoDB con Mongoose para gestionar la información de usuarios, publicaciones, materiales y demás entidades del sistema.",
                "Actualmente desempeño el rol de Scrum Master, facilitando la organización del equipo, el seguimiento de tareas y la coordinación de las actividades de desarrollo."
            ],
            stack: [
                "React",
                "JavaScript",
                "Vite",
                "Tailwind CSS",
                "Node.js",
                "Express",
                "MongoDB",
                "Mongoose",
                "JWT",
                "Cloudinary",
            ],
            images: [economiaCircular],
            repoLink: "",
        },
    ];