/**
 * "Proyectos Destacados" cards + data backing the project detail pages
 * (`/proyectos` and `/proyectos/:id`).
 *
 * To add a new project, push another object here — `id` must be
 * unique (it becomes the URL slug, e.g. `/proyectos/mi-proyecto`).
 * Put a thumbnail at `public/images/projects/<file>` and reference it
 * as `/images/projects/<file>`, or use a full https URL.
 *
 * `categoryId` must match an id in `src/data/projectCategories.ts` —
 * that file is also where you add a brand-new kind of project (data
 * science, domótica, project management...) or temporarily hide one
 * that's gone quiet for a while.
 *
 * Only `liveUrl` / `repoUrl` / `videoUrl` you actually have need to be
 * set — omit any you don't have yet and its button simply won't render
 * on the detail page. `liveUrl` in particular is what shows the "Ver
 * sitio en vivo" button on a web project — only set it once the site
 * is actually online. Set `featured: true` to show a project in the
 * homepage teaser grid (the full list always appears on `/proyectos`).
 *
 * `gallery` is an optional list of `{ image, caption }` screenshots
 * shown as a carousel on the detail page. `ieea-plataforma` below uses
 * real screenshots of the live site; most of the others still use
 * placeholder mockups (see README) since no real screenshots were
 * available yet — swap them for actual photos/screenshots any time.
 *
 * `content` is the richer alternative to `longDescription`: an
 * ordered list of paragraph/image blocks, so a screenshot can sit
 * right next to the part of the story it illustrates instead of only
 * living in the separate `gallery` carousel further down the page —
 * see the example on `ieea-plataforma` below. `documents` (not used by
 * any project right now, but any project can add it) attaches
 * downloadable files (a PDF manual, spec sheet...) as buttons on the
 * detail page. `experienceId` links a project to the job it was done
 * under (must match an id in `src/data/experience.ts`) — set it and
 * that role's own "Ver más" page automatically lists the project
 * under "Proyectos relacionados".
 */
import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'ieea-plataforma',
    title: 'Sitio de Apoyo — Servicio Social IEEA',
    description:
      'Sitio web independiente con procesos, guías, documentos y preguntas frecuentes para orientar a los estudiantes que hacen su servicio social en el IEEA.',
    highlights: [
      'Guía paso a paso del proceso de registro, con la lista exacta de documentos requeridos y enlaces para descargarlos.',
      'Banco de guías "cómo hacer" (generar el RFE y el correo institucional, llenar un acuse, llenar la hoja de respuestas, verificar si un adulto ya está en el sistema, etc.).',
      'Repositorio de formatos oficiales descargables en PDF (registro de prestador, registro de beneficiario, hoja de respuestas, informe de altas).',
      'Directorio de sitios oficiales relacionados (IEEA Estatal SLP, Google Classroom del Tec, consulta de CURP, generador de RFE).',
      'Preguntas frecuentes con buscador y filtro por categoría.',
      'Sistema de avisos/convocatorias con ventana emergente, para anunciar por ejemplo la apertura de una nueva convocatoria de servicio social.',
      'Aviso de transparencia visible en el sitio: aclara que es un proyecto personal independiente, sin afiliación oficial, e invita a verificar siempre en los portales oficiales de cada institución.',
    ],
    // Real screenshots of the live site (see gallery below) tell the
    // story in the order a new prestador de servicio social would
    // actually move through the site: llega, ve el proceso, y de ahí
    // resuelve dudas puntuales con las guías y documentos.
    content: [
      {
        type: 'paragraph',
        text: 'Cada semestre, como encargado del Servicio Social del Tecnológico en la coordinación del IEEA, respondía las mismas dudas una y otra vez a cada chico nuevo: qué documentos traer, dónde conseguir tal formato, cómo llenar el acuse o la hoja de respuestas, cómo generar su RFE. Para dejar de repetir lo mismo por WhatsApp o en persona, construí este sitio independiente que concentra todo ese proceso en un solo lugar.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/ieea-ss-inicio.jpg',
        alt: 'Página de inicio del sitio, explicando qué es el IEEA y sus servicios',
        caption: 'Inicio: qué es el IEEA y qué implica hacer el servicio social ahí.',
      },
      {
        type: 'paragraph',
        text: 'La sección "Procesos" es el corazón del sitio: una guía paso a paso (empezando por la entrega de papelería y el registro) con la lista exacta de documentos que se piden — CURP, acta de nacimiento, INE, recibo de luz, fotografía, constancia de estudios — cada uno con su enlace directo de descarga o de solicitud, para que nadie tenga que preguntarme dónde conseguirlos.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/ieea-ss-procesos.jpg',
        alt: 'Página de procesos con el primer paso: entrega de papelería y registro',
        caption: 'Procesos: primer paso del registro, con checklist de documentos y enlaces de descarga.',
      },
      {
        type: 'paragraph',
        text: 'Alrededor de ese proceso agregué tres secciones de apoyo: "Guías" con instructivos para las tareas más confusas (generar el RFE, llenar un acuse, llenar la hoja de respuestas), "Documentos" con todos los formatos oficiales descargables en PDF, y "Sitios" con un directorio de los portales externos que sí se necesitan (el del IEEA estatal, el Classroom del Tec, la consulta de CURP, el generador de RFE) — así nadie pierde tiempo buscándolos.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/ieea-ss-guias.jpg',
        alt: 'Página de guías con instructivos paso a paso',
        caption: 'Guías: instructivos para los trámites que más dudas generaban.',
      },
      {
        type: 'paragraph',
        text: 'Cerré con "Preguntas" (un FAQ con buscador y filtro) y "Contáctanos" (los datos de la coordinación y su ubicación en mapa), y un sistema de avisos en ventana emergente para anunciar convocatorias nuevas sin tener que avisar a cada quien por separado. Como es un proyecto personal y no un canal oficial del IEEA, el sitio deja eso muy claro desde el inicio y recomienda siempre verificar en los portales oficiales.',
      },
    ],
    categoryId: 'desarrollo-web',
    tags: ['React', 'TailwindCSS', 'Netlify'],
    image: '/images/projects/gallery/ieea-ss-inicio.jpg',
    // ⏳ Pendiente — Cesar va a compartir la URL del repo público;
    // agrégala aquí como `repoUrl: '...'` en cuanto la tengas.
    liveUrl: 'https://ss-ieeacz2406-tecnmvalles.netlify.app/',
    gallery: [
      { image: '/images/projects/gallery/ieea-ss-inicio.jpg', caption: 'Inicio' },
      { image: '/images/projects/gallery/ieea-ss-procesos.jpg', caption: 'Procesos: paso a paso del registro' },
      { image: '/images/projects/gallery/ieea-ss-convocatoria.jpg', caption: 'Aviso emergente de convocatoria' },
      { image: '/images/projects/gallery/ieea-ss-guias.jpg', caption: 'Guías paso a paso' },
      { image: '/images/projects/gallery/ieea-ss-documentos.jpg', caption: 'Documentos y formatos descargables' },
      { image: '/images/projects/gallery/ieea-ss-sitios.jpg', caption: 'Directorio de sitios oficiales relacionados' },
      { image: '/images/projects/gallery/ieea-ss-preguntas.jpg', caption: 'Preguntas frecuentes con buscador' },
      { image: '/images/projects/gallery/ieea-ss-contacto.jpg', caption: 'Contacto y ubicación de la coordinación' },
    ],
    // Este proyecto se hizo en paralelo al puesto en IEEA — ver
    // `src/data/experience.ts` (`exp-ieea`). Con esto vinculado, la
    // página de esa experiencia (`/experiencia/exp-ieea`) lista este
    // proyecto automáticamente en "Proyectos relacionados".
    experienceId: 'exp-ieea',
    featured: true,
  },
  {
    id: 'app-servicios-domicilio',
    title: 'App Servicios a Domicilio',
    description: 'Aplicación móvil tipo Uber para servicios de limpieza y lavandería.',
    longDescription:
      'Aplicación móvil que conecta clientes con proveedores de servicios de limpieza y lavandería a domicilio, con un flujo similar al de apps de transporte: solicitud del servicio, seguimiento en tiempo real y pago dentro de la app.',
    highlights: [
      'Solicitud de servicio en tiempo real con seguimiento del proveedor.',
      'Autenticación y perfiles para clientes y prestadores de servicio.',
      'Pagos integrados con Stripe.',
      'Backend y sincronización en tiempo real con Firebase.',
    ],
    categoryId: 'desarrollo-movil',
    tags: ['React Native', 'Firebase', 'Stripe'],
    image: '/images/projects/app-servicios.svg',
    // ⏳ Pendiente — este repoUrl apuntaba a un usuario de GitHub de
    // ejemplo (cemt-dev) que no es tu cuenta real; se quitó para no
    // dejar un enlace roto. Agrégalo de nuevo aquí con la URL real del
    // repo en cuanto lo subas a https://github.com/CesarEMToledo.
    gallery: [
      { image: '/images/projects/gallery/app-servicios-1.svg', caption: 'Pantalla de inicio' },
      { image: '/images/projects/gallery/app-servicios-2.svg', caption: 'Seguimiento en tiempo real' },
    ],
    featured: true,
  },
  {
    id: 'app-gestion-constructora',
    title: 'App de Gestión para Constructora',
    description:
      'Sistema de gestión integral para una constructora: control de personal, inventario, mantenimiento, asistencia y despliegue de pagos.',
    longDescription:
      'Plataforma pensada para centralizar la operación diaria de una constructora en un solo lugar: quién está en cada obra, qué material hay disponible en almacén, qué maquinaria necesita mantenimiento, quién asistió y cuándo, y el control y despliegue de los pagos de nómina y proveedores — todo lo que hoy se lleva disperso en hojas de cálculo y controles en papel.',
    highlights: [
      'Control de personal: asignación de trabajadores a obras/proyectos activos y su rol en cada uno.',
      'Control de asistencia: registro de entradas/salidas por obra, con historial por trabajador.',
      'Inventario: existencias de materiales y herramienta por almacén/obra, con alertas de mínimos.',
      'Mantenimiento: calendario y bitácora de mantenimiento preventivo/correctivo de maquinaria y equipo.',
      'Control y despliegue de pagos: cálculo y seguimiento de pagos de nómina y a proveedores por obra.',
    ],
    categoryId: 'gestion-proyectos',
    tags: ['React', 'Node.js', 'MySQL'],
    image: '/images/projects/constructora.svg',
    featured: true,
  },
  {
    id: 'sasa',
    title: 'SASA — Sistema de Atención y Seguimiento de Adultos',
    description:
      'Sistema para llevar el control de técnicos, voluntarios y personal que atienden a adultos con discapacidad, ampliando el modelo del sitio de servicio social del IEEA a un SASA de acceso libre.',
    longDescription:
      'Nace como una ampliación del sitio de apoyo que construí para el servicio social del IEEA: en vez de limitarse a esa gestión, busca llevar el control de todos los que trabajan directamente con adultos con discapacidad mediante la atención o aplicación de PEC — técnicos, voluntarios, personal de base y personal por honorarios — para que cualquiera de ellos pueda registrar y dar seguimiento a su atención, no solo el personal de control escolar o los administrativos seleccionados que hoy tienen acceso al SASA oficial. Esto evita que un adulto quede sin atención por un descuido que nadie detecta a tiempo, y da a cualquier responsable un control en tiempo y forma de cómo va cada caso.',
    highlights: [
      'Registro de atención/aplicación de PEC accesible para técnicos, voluntarios, personal de base y por honorarios — no solo para control escolar y administrativos selectos.',
      'Seguimiento por adulto atendido, para detectar a tiempo si alguno quedó sin atención por un descuido.',
      'Panel de control en tiempo y forma para que cada responsable vea el avance de sus casos sin depender de reportes de terceros.',
      'Pensado como un SASA de acceso libre: la meta es que cualquier persona que atienda adultos pueda usarlo, no un grupo restringido.',
    ],
    categoryId: 'desarrollo-web',
    tags: ['React', 'TailwindCSS', 'PWA'],
    image: '/images/projects/sasa.svg',
    // Este proyecto amplía el trabajo hecho durante el puesto en IEEA
    // — ver `src/data/experience.ts` (`exp-ieea`).
    experienceId: 'exp-ieea',
    featured: true,
  },
  {
    id: 'plataforma-propiedades',
    title: 'Plataforma de Renta y Venta de Propiedades',
    description:
      'Plataforma tipo Airbnb para renta y venta de propiedades, terrenos y demás bienes inmuebles.',
    longDescription:
      'Plataforma web para publicar y buscar propiedades en renta o en venta — casas, departamentos, terrenos y otros inmuebles — con búsqueda y filtros por ubicación, precio y tipo de propiedad, fichas con fotos y detalles de cada publicación, y contacto directo entre quien publica y quien busca.',
    highlights: [
      'Publicación de propiedades en renta o venta, con fotos, ubicación y detalles.',
      'Búsqueda y filtros por tipo de propiedad, ubicación y rango de precio.',
      'Fichas de propiedad con galería de imágenes y datos de contacto.',
    ],
    categoryId: 'desarrollo-web',
    tags: ['React', 'Node.js', 'MySQL'],
    image: '/images/projects/propiedades.svg',
    featured: true,
  },
]
