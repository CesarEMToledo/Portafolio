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
 *
 * The order of this array is the order shown on the site: the homepage
 * takes the first featured ones, so keep the strongest projects first.
 */
import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'tlali',
    cvTitle: 'Tlali — Gestión educativa',
    cvOrder: 1,
    cvSummary:
      'Sistema web para el IEEA: control del Servicio Social, adultos y personal por estado, coordinación y escuela, con roles, cartas en lote y expediente digital.',
    cvTech: ['React', 'Fastify', 'PostgreSQL'],
    title: 'Tlali — Gestión Educativa (el nuevo SASA)',
    description:
      'Plataforma web en producción para el control del Servicio Social y del personal del IEEA: prestadores, adultos, trabajadores, cartas, expedientes, metas y reportes, por estado, coordinación, microrregión y escuela.',
    status: 'En producción',
    highlights: [
      'En línea desde noviembre de 2026.',
      'Estructura por Estado → Coordinación de zona → Microrregión → Escuela, con roles por asignación (rol + lugar + módulo): administrador, capturista o solo lectura, y nadie puede dar permisos mayores a los suyos.',
      'Dos módulos en uno: Servicio Social (prestadores y los adultos que atienden) y Personal IEEA (técnicos, voluntarios y figuras solidarias), cada uno con su propio alcance.',
      'Datos que se llenan solos: fecha de nacimiento y sexo desde la CURP, sugerencia de RFC/RFE, fecha de término a 6 meses, nombres en formato correcto y aviso de CURP duplicada.',
      'Cartas de aceptación y liberación y reconocimientos generados en lote con membretes editables por estado, coordinación o microrregión, folio consecutivo del oficio y fecha en día hábil.',
      'Expediente digital: cada documento (foto, CURP, INE, acta, recibo de luz…) se convierte en el navegador a un JPG de máximo 80 KB y se sube solo a la carpeta de Google Drive que le corresponde.',
      'Seguimiento de cada adulto: aplicaciones de examen, acuses de certificado (por llegar, en firma, entregado) y paso automático al siguiente nivel.',
      'Metas y logros por microrregión, bajas por inactividad en lote y cálculo de gratificaciones por desempeño con descarga en Excel.',
      'Importación del Excel de control que se usaba antes, sin duplicar personas, y exportación a Excel con filtros.',
      '"Pendientes de hoy": cada usuario ve solo lo que puede resolver (solicitudes, acuses, exámenes sin resultado, prestadores por liberar…) con acceso directo a donde se resuelve.',
      'Mantenimiento y seguridad: respaldos diarios automáticos con segunda copia, modo mantenimiento con plan B, sesiones revocables, marca de agua, bitácora de cambios y aviso de privacidad.',
    ],
    content: [
      {
        type: 'paragraph',
        text: 'Tlali es la evolución de SASA, la idea de un sistema de acceso libre para dar seguimiento a la atención de adultos. Empezó como una forma de dejar atrás el Excel con el que llevaba el Servicio Social del Tecnológico y terminó convirtiéndose en una plataforma completa de gestión educativa: hoy ya está en línea, en su propio dominio.',
      },
      {
        type: 'paragraph',
        text: 'El problema de fondo era el mismo que me llevó a hacer el sitio de apoyo del servicio social: horas de trabajo repetitivo. Reducir fotos a mano, capturar dos veces los mismos datos, calcular el RFE, armar cartas una por una en Word y reportes en Excel cada mes, y una información repartida entre oficinas, chats y hojas de cálculo. Tlali concentra todo eso en un solo lugar y deja que el sistema haga lo mecánico.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/tlali-ficha-prestador.jpg',
        alt: 'Ficha de un prestador de servicio social en Tlali, con su ID, estatus y datos personales',
        caption: 'Ficha del prestador: ID corto para archivar, estatus, ubicación en la estructura y datos protegidos contra cambios accidentales (datos de prueba).',
      },
      {
        type: 'paragraph',
        text: 'Cada persona tiene un ID corto (P-0012 para prestadores, A-0045 para adultos, T-0003 para trabajadores) que aparece en listas, fichas y en los Excel, y el buscador global (Ctrl+K) entiende nombre, CURP, RFC o ese ID. Los datos están "protegidos" por defecto: para cambiar algo hay que oprimir Editar, lo que evita errores al consultar. Desde la ficha del prestador se registran las aplicaciones de sus adultos, se generan sus cartas y se lleva su expediente digital.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/tlali-ficha-trabajador.jpg',
        alt: 'Ficha de un trabajador del IEEA en el módulo de Empleados y voluntarios',
        caption: 'Módulo de Empleados y voluntarios: ficha de un trabajador con su puesto y lugar dentro de la estructura (datos de prueba).',
      },
      {
        type: 'paragraph',
        text: 'Pensado para el celular: muchos prestadores y técnicos trabajan en campo, así que todo funciona en pantallas pequeñas, con letra grande, pasos cortos y una ayuda "¿Cómo se hace?" en cada pantalla. Los prestadores pueden llenar su registro y consultar su avance con un enlace, y la oficina solo revisa.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/tlali-celular.jpg',
        alt: 'Dos capturas de Tlali en celular: ficha de prestador y edición de datos de un trabajador',
        caption: 'La misma ficha en el celular: pestañas de Seguimiento, Datos y Expediente, y modo de edición.',
      },
      {
        type: 'paragraph',
        text: 'Lo construí de punta a punta: base de datos PostgreSQL con Drizzle ORM y migraciones automáticas, API en Fastify, interfaz en React con Vite, Tailwind CSS y TanStack Query, generación de documentos listos para imprimir, integración con Google Drive mediante Apps Script, y toda la parte operativa: respaldos cifrados diarios, restauración con un clic, tareas automáticas de mantenimiento y protección de pantalla.',
      },
    ],
    categoryId: 'desarrollo-web',
    tags: ['React', 'Vite', 'Fastify', 'PostgreSQL', 'Drizzle ORM', 'TailwindCSS', 'TanStack Query', 'Google Apps Script'],
    image: '/images/projects/gallery/tlali-ficha-prestador.jpg',
    gallery: [
      { image: '/images/projects/gallery/tlali-ficha-prestador.jpg', caption: 'Ficha del prestador (datos de prueba)' },
      { image: '/images/projects/gallery/tlali-ficha-trabajador.jpg', caption: 'Ficha de un trabajador (datos de prueba)' },
      { image: '/images/projects/gallery/tlali-prestador-celular.jpg', caption: 'Ficha del prestador en el celular' },
      { image: '/images/projects/gallery/tlali-trabajador-celular.jpg', caption: 'Edición de datos en el celular' },
    ],
    // Tlali sustituye al antiguo proyecto "SASA" y nace del trabajo en
    // IEEA — ver `src/data/experience.ts` (`exp-ieea`). Sin `liveUrl` a
    // propósito: la plataforma es de acceso restringido.
    experienceId: 'exp-ieea',
    featured: true,
  },
  {
    id: 'checora',
    cvTitle: 'Checora — Asistencia, RH y nómina',
    cvOrder: 2,
    cvSummary:
      'Sistema para pymes: registro de asistencia con reconocimiento facial y geocerca, nómina con IMSS e ISR, y app móvil que funciona sin señal. Con 193 pruebas automatizadas.',
    cvTech: ['Next.js', 'PostgreSQL', 'Expo'],
    title: 'Checora — Asistencia, RH y Nómina para PyMEs',
    description:
      'Plataforma multiempresa (SaaS) de control de asistencia a prueba de suplantación con reconocimiento facial, más RH, nómina con IMSS e ISR, destajo y obras de construcción, para empresas y pymes mexicanas.',
    status: 'En desarrollo',
    highlights: [
      'Marcaje a prueba de suplantación: QR del gafete, prueba de vida con un gesto al azar (parpadear o girar la cabeza) y reconocimiento facial que se procesa en el propio dispositivo, sin costo por uso.',
      'Validación de geocerca, detección de GPS falso y celular registrado al empleado; en tableta, la tableta queda ligada a su área. Todo intento queda registrado, aceptado o rechazado.',
      'Chequeos aleatorios durante la jornada por puesto, programados por el servidor y avisados por notificación.',
      'App móvil (Expo / React Native) con tres modos: celular del empleado, tableta del área y celular del encargado de obra, que funciona sin señal hasta 72 horas.',
      'Construcción y trabajo de campo: varias obras en el día, destajo con séptimo día proporcional, horas extra dobles y triples según la LFT, y actas de accidente con plazo de aviso al IMSS.',
      'Nómina mexicana completa: ISR, IMSS, aguinaldo, PTU, vacaciones, finiquitos, comisiones, reparto de propinas, descuentos (FONACOT, pensión, préstamos) con topes de ley y archivo de dispersión bancaria. El timbrado CFDI está en modo de prueba.',
      '18 plantillas de giro de negocio (panadería, constructora, restaurante, seguridad…) que crean puestos, horarios rotativos (24x24, 12x36…) y festivos de ley automáticamente.',
      'Deducciones personales y declaración anual por trabajador, con validación de facturas y topes, más un paquete para el contador.',
      'Consola del negocio SaaS: cobranza mensual con prórroga, reparto de ingresos, comisiones de vendedores, impuestos estimados y pasarela de pago con Stripe lista para activar.',
      'Seguridad: datos sensibles cifrados (AES-256-GCM), verificación en dos pasos, cuentas trampa y detección de extracción masiva, respaldos diarios cifrados con copia externa y un plan de contingencia de un botón.',
      '193 pruebas automatizadas sobre las reglas de negocio (geocerca, rostro, retardos, horas extra, ISR, IMSS, finiquitos, CFDI).',
    ],
    content: [
      {
        type: 'paragraph',
        text: 'Checora nació de un problema muy concreto: en muchos negocios el control de asistencia se hace con un checador que cualquiera puede "engañar" (un compañero checa por otro) y la nómina se arma a mano en Excel. Quise resolver las dos cosas juntas y para cualquier tamaño de empresa, ofreciéndolo como servicio mensual: cada empresa se registra sola, elige su giro y en minutos tiene su panel listo.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/checora-registro.jpg',
        alt: 'Pantalla de registro de Checora con el mensaje "Empieza hoy, sin tarjeta"',
        caption: 'Registro: cualquier empresa da de alta su cuenta en minutos, sin tarjeta.',
      },
      {
        type: 'paragraph',
        text: 'El corazón es el marcaje. El empleado se identifica con el QR de su gafete, la app le pide un gesto al azar para comprobar que es una persona real, y su rostro se convierte en un vector en el mismo celular; el servidor solo lo compara contra las fotos de esa persona. En celular además se valida la geocerca del área, que no sea un GPS falso y que el teléfono sea del empleado. Desde el panel, "¿Quién está hoy?" muestra en tiempo real quién llegó, quién viene tarde y los intentos bloqueados.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/checora-hoy.jpg',
        alt: 'Panel "¿Quién está hoy?" con presentes, retardos, faltas e intentos bloqueados',
        caption: '"¿Quién está hoy?": asistencia del día en tiempo real, con alertas de intentos bloqueados.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/checora-empleado.jpg',
        alt: 'Ficha de empleado con su gafete y código QR, datos laborales y seguridad del marcaje',
        caption: 'Ficha del empleado con su gafete QR, datos laborales y configuración de seguridad del marcaje.',
      },
      {
        type: 'paragraph',
        text: 'Le di especial atención a la construcción, donde el control es más difícil: un empleado puede checar en varias obras el mismo día, el encargado de obra puede marcar a toda su cuadrilla con un toque desde su celular (aunque no haya señal) y capturar el destajo por pieza o avance. La nómina suma el séptimo día proporcional, completa al salario mínimo si no se alcanzó y calcula horas extra dobles y triples según la Ley Federal del Trabajo.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/checora-obra-marcajes.jpg',
        alt: 'Lista de marcajes de una constructora con método, área y resultado',
        caption: 'Marcajes de una constructora de demostración: cada intento queda registrado con su método y resultado.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/checora-obra-destajo.jpg',
        alt: 'Captura de destajo por cuadrilla con total de la semana',
        caption: 'Destajo: captura de avance por cuadrilla y total de la semana por trabajador.',
      },
      {
        type: 'paragraph',
        text: 'Con la asistencia lista, la nómina sale sola: percepciones, ISR, IMSS, INFONAVIT, comisiones, propinas, descuentos con los topes de ley y el recibo de cada trabajador, además del archivo para pagar por banco y el timbrado CFDI, que por ahora está en modo de prueba. Para el contador hay un paquete mensual con lo que se debe pagar y cuándo, los avisos al IMSS y un módulo de deducciones personales para la declaración anual de cada trabajador.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/checora-nomina-recibo.jpg',
        alt: 'Recibo de nómina de un trabajador con percepciones, deducciones y neto a pagar',
        caption: 'Recibo de nómina con percepciones, deducciones y lo que le cuesta el trabajador a la empresa.',
      },
      {
        type: 'paragraph',
        text: 'Como es un servicio para muchas empresas, también construí la consola del negocio: cobranza mensual con avisos y prórroga, reparto de ingresos, comisiones de vendedores, impuestos estimados, una pasarela de pago con Stripe protegida con verificación en dos pasos, y un panel de mantenimiento con salud del servidor, respaldos cifrados, bloqueo de IPs y modo bajo ataque. La parte web está hecha con Next.js, PostgreSQL y Prisma, y la app con Expo (React Native).',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/checora-mantenimiento.jpg',
        alt: 'Panel de mantenimiento con alertas de seguridad, salud del sistema y respaldos',
        caption: 'Mantenimiento: salud del sistema, revisión de seguridad, respaldos y alertas.',
      },
    ],
    categoryId: 'desarrollo-web',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Expo', 'React Native', 'Stripe', 'ONNX'],
    image: '/images/projects/gallery/checora-hoy.jpg',
    gallery: [
      { image: '/images/projects/gallery/checora-registro.jpg', caption: 'Registro de una nueva empresa' },
      { image: '/images/projects/gallery/checora-bienvenida.jpg', caption: 'Primeros pasos: todo listo en 5 pasos' },
      { image: '/images/projects/gallery/checora-hoy.jpg', caption: '¿Quién está hoy? Asistencia en tiempo real' },
      { image: '/images/projects/gallery/checora-empleado.jpg', caption: 'Ficha del empleado con gafete QR' },
      { image: '/images/projects/gallery/checora-obra-marcajes.jpg', caption: 'Marcajes en obra' },
      { image: '/images/projects/gallery/checora-obra-destajo.jpg', caption: 'Destajo por cuadrilla' },
      { image: '/images/projects/gallery/checora-obra-accidente.jpg', caption: 'Acta de accidente de trabajo' },
      { image: '/images/projects/gallery/checora-giro-horarios.jpg', caption: 'Puestos, horarios y festivos' },
      { image: '/images/projects/gallery/checora-giro-configuracion.jpg', caption: 'Configuración por giro de negocio' },
      { image: '/images/projects/gallery/checora-nomina.jpg', caption: 'Nómina quincenal' },
      { image: '/images/projects/gallery/checora-nomina-recibo.jpg', caption: 'Recibo de nómina' },
      { image: '/images/projects/gallery/checora-imss.jpg', caption: 'Avisos al IMSS' },
      { image: '/images/projects/gallery/checora-contador.jpg', caption: 'Paquete para el contador' },
      { image: '/images/projects/gallery/checora-deducciones-trabajador.jpg', caption: 'Deducciones y declaración anual' },
      { image: '/images/projects/gallery/checora-plataforma.jpg', caption: 'Consola del negocio: clientes' },
      { image: '/images/projects/gallery/checora-saas-cobranza.jpg', caption: 'Cobranza mensual' },
      { image: '/images/projects/gallery/checora-mantenimiento.jpg', caption: 'Mantenimiento y seguridad' },
    ],
    featured: true,
  },
  {
    id: 'casa-inteligente',
    cvTitle: 'Casa inteligente',
    cvOrder: 3,
    cvSummary:
      'Instalación en mi casa: red mesh, cámaras IP, apagadores inteligentes y sensores que prenden y apagan las luces al abrir o cerrar las puertas, aun sin internet.',
    cvTech: ['Red mesh', 'Zigbee', 'Cámaras IP'],
    title: 'Casa inteligente: red mesh, cámaras y luces automáticas',
    description:
      'Instalación física en mi propia casa: WiFi en toda la casa con red mesh, cámaras, apagadores inteligentes y sensores en las puertas que prenden y apagan las luces, aun sin internet.',
    status: 'En uso',
    content: [
      {
        type: 'paragraph',
        text: 'Este proyecto lo hice en mi propia casa y por etapas. Lo primero fue la red: antes de poner cualquier dispositivo necesitaba que el internet llegara bien a toda la casa, así que instalé una red mesh con un nodo principal y dos secundarios.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/casa-mesh.jpg',
        alt: 'Diagrama de la red mesh con un nodo principal y dos secundarios',
        caption: 'Red mesh: un nodo principal y dos secundarios (diagrama representativo).',
      },
      {
        type: 'paragraph',
        text: 'Con la red lista puse las cámaras, que se consultan desde el celular, y después cambié los apagadores por unos inteligentes. Hay de una, dos y tres vías, según lo que controla cada uno: luces interiores, luz exterior o ventilador.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/casa-camaras.jpg',
        alt: 'Aplicación con dos cámaras, con la imagen difuminada',
        caption: 'Cámaras en la aplicación. La imagen está difuminada a propósito, por seguridad.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/casa-apagadores.jpg',
        alt: 'Aplicación con apagadores inteligentes de tres, dos y una vía',
        caption: 'Apagadores inteligentes de tres, dos y una vía.',
      },
      {
        type: 'paragraph',
        text: 'Al final instalé sensores en las puertas: al abrir la puerta se prenden las luces y al cerrarla se apagan.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/casa-sensores.jpg',
        alt: 'Aplicación con tres sensores de puerta, con su estado oculto',
        caption: 'Sensores de puerta. El estado y la hora están ocultos por seguridad.',
      },
      {
        type: 'paragraph',
        text: 'Los sensores y los apagadores se comunican por Zigbee con un puente que está dentro de la casa. Por eso, si se va el internet, las luces siguen respondiendo a las puertas sin problema; lo único que espera a que regrese la conexión es el control a distancia desde el celular.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/casa-sin-internet.jpg',
        alt: 'Diagrama: sensor de puerta, puente Zigbee y apagador funcionan dentro de la casa; el internet solo se usa para el control remoto',
        caption: 'La automatización se resuelve dentro de la casa; el internet solo se usa para el control remoto.',
      },
    ],
    highlights: [
      'Red mesh con un nodo principal y dos secundarios para cubrir toda la casa.',
      'Cámaras IP con consulta desde el celular.',
      'Tres apagadores inteligentes Zigbee (de una, dos y tres vías) para luces y ventilador.',
      'Tres sensores de puerta que prenden las luces al abrir y las apagan al cerrar.',
      'Las luces automáticas siguen funcionando aunque se vaya el internet.',
      'Instalación por etapas: primero la red, después las cámaras, los apagadores y los sensores.',
    ],
    categoryId: 'domotica',
    tags: ['Red mesh', 'Zigbee', 'Cámaras IP', 'Sensores', 'Apagadores inteligentes', 'Electricidad'],
    image: '/images/projects/gallery/casa-portada.jpg',
    gallery: [
      { image: '/images/projects/gallery/casa-mesh.jpg', caption: 'Red mesh' },
      { image: '/images/projects/gallery/casa-camaras.jpg', caption: 'Cámaras (imagen difuminada por seguridad)' },
      { image: '/images/projects/gallery/casa-apagadores.jpg', caption: 'Apagadores inteligentes' },
      { image: '/images/projects/gallery/casa-sensores.jpg', caption: 'Sensores en las puertas' },
      { image: '/images/projects/gallery/casa-sin-internet.jpg', caption: 'Cómo funciona sin internet' },
    ],
    featured: true,
  },
  {
    id: 'ieea-plataforma',
    cvTitle: 'Sitio de Apoyo al Servicio Social IEEA',
    cvOrder: 4,
    cvSummary:
      'Guía de procesos, formatos y avisos para prestadores; actualizado en 2026 con un proceso de 9 pasos y sección de anuncios.',
    cvTech: ['React', 'Tailwind CSS'],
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
      'Actualización 2026: rediseño completo de la interfaz y requisitos al día para la convocatoria 2026-2.',
      'Proceso ampliado a 9 pasos (de la entrega de papelería hasta el reporte final), con línea de tiempo, acceso rápido a cada paso por número, notas importantes y botones directos a la guía de cada trámite.',
      'Nueva sección de Anuncios con página propia para cada aviso: convocatorias, constancia de estudios gratis, grupo de WhatsApp, entregas de certificados y consejos para la entrevista.',
      'Preparado para varias escuelas: cada institución puede tener su propio proceso y sus propios contactos, además de los del IEEA.',
      'Aviso legal, política de privacidad y términos de uso en páginas dedicadas.',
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
      {
        type: 'image',
        image: '/images/projects/gallery/ieea-ss-convocatoria.jpg',
        alt: 'Aviso emergente anunciando una convocatoria de servicio social',
        caption: 'Avisos emergentes para anunciar convocatorias sin escribirle a cada quien.',
      },
      {
        type: 'paragraph',
        text: 'En 2026 le hice una actualización grande. Rediseñé la interfaz, puse al día los requisitos para la convocatoria 2026-2 y amplié el proceso a 9 pasos, desde la entrega de papelería hasta el reporte final, con una línea de tiempo y botones para brincar directo a cualquier paso. Cada paso ahora trae sus notas importantes y el enlace a la guía del trámite. También agregué una sección de Anuncios donde cada aviso tiene su propia página (convocatorias, la constancia de estudios gratis, el grupo de WhatsApp o la entrega de certificados), separé los procesos y los contactos por escuela para que el sitio pueda crecer a otras instituciones, y sumé páginas de aviso legal, privacidad y términos de uso.',
      },
      {
        type: 'paragraph',
        text: 'Este sitio fue el primer paso: lo que aprendí aquí sobre el proceso real del servicio social es la base de Tlali, la plataforma completa de gestión que construí después.',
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
    id: 'kit-mantenimiento-pc',
    cvTitle: 'Kit de Mantenimiento PC',
    cvOrder: 5,
    cvSummary:
      'Herramienta portable que uso en soporte: mantenimiento, diagnóstico de fallas, respaldo, drivers y red en Windows XP a 11, con reporte para el cliente.',
    cvTech: ['Batch', 'PowerShell'],
    title: 'Kit de Mantenimiento PC — "navaja suiza" para soporte técnico',
    description:
      'Herramienta portable en Batch y PowerShell que uso para dar mantenimiento, diagnosticar y respaldar equipos Windows desde una USB, y que al final genera un reporte sencillo para el cliente.',
    status: 'En uso',
    content: [
      {
        type: 'paragraph',
        text: 'Este proyecto salió de mi trabajo diario dando soporte a computadoras. Cada equipo pedía los mismos pasos (limpiar temporales, revisar el disco, reparar Windows, checar la red, respaldar antes de formatear) y hacerlos a mano tomaba tiempo y era fácil saltarse alguno. Así que fui juntando esos pasos en un solo programa que se abre desde una USB, hace todas las preguntas al inicio y después trabaja solo.',
      },
      {
        type: 'paragraph',
        text: 'El mantenimiento completo sigue unos 14 pasos: punto de restauración, limpieza de temporales de todos los usuarios y de los navegadores (sin tocar historial ni contraseñas), liberador de espacio, DISM y SFC para reparar Windows, CHKDSK, TRIM en SSD o desfragmentación en discos mecánicos, análisis con Defender, inventario, diagnóstico de red y una prueba de rendimiento. Funciona desde Windows XP hasta Windows 11 y solo usa las herramientas que existen en cada versión.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/mant-diag.jpg',
        alt: 'Resultado del diagnóstico de fallas físicas con alertas y plan de acción',
        caption: 'Diagnóstico de fallas físicas: disco (SMART), RAM, video, pila CMOS y apagados, con un plan de acción en orden.',
      },
      {
        type: 'paragraph',
        text: 'Lo que más trabajo me costó fue hacerlo confiable en equipos lentos o con problemas: tiene un "vigilante" que distingue una tarea lenta de una que se trabó (mide procesador y disco), un punto de guardado para continuar donde se quedó si hubo un apagón, y un modo de simulación que revisa todo sin modificar nada. No reemplaza a herramientas especializadas como CrystalDiskInfo o MemTest86; el propio reporte las recomienda cuando hace falta confirmar.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/mant-reporte.jpg',
        alt: 'Reporte de servicio técnico en HTML para entregar al cliente',
        caption: 'Reporte para el cliente en HTML, listo para imprimir y firmar (datos del equipo de ejemplo).',
      },
    ],
    highlights: [
      '100% portable: se copia solo al disco al iniciar, así que se puede retirar la USB a mitad del proceso.',
      'Mantenimiento completo en ~14 pasos, adaptado a cada versión de Windows (XP a 11) y a cada tipo de disco (SSD o HDD).',
      'Diagnóstico de fallas físicas, salud de discos (S.M.A.R.T.) y revisión de pantallas azules, con recomendaciones claras.',
      'Análisis de rendimiento: por qué está lento, programas de inicio, prueba de velocidad y modo de apariencia mínima para equipos lentos.',
      'Respaldo y restauración de información, extracción e instalación de drivers, inventario de programas y librerías (Visual C++, .NET, DirectX) para equipos recién formateados.',
      'Red: diagnóstico de conectividad, cambio de IP y DNS, reparación de emergencia y escaneo de la red local.',
      'Revisión de seguridad y búsqueda de virus y programas no deseados.',
      'Punto de guardado ante apagones, detección de tareas trabadas y modo simulación que no modifica nada.',
      'Genera un reporte en HTML para el cliente con lo que se encontró, lo que se hizo y las recomendaciones.',
    ],
    categoryId: 'soporte-mantenimiento',
    tags: ['Batch', 'PowerShell', 'Windows', 'Soporte técnico', 'Diagnóstico'],
    image: '/images/projects/gallery/mant-menu.jpg',
    gallery: [
      { image: '/images/projects/gallery/mant-menu.jpg', caption: 'Menú principal' },
      { image: '/images/projects/gallery/mant-diag.jpg', caption: 'Diagnóstico de fallas físicas' },
      { image: '/images/projects/gallery/mant-reporte.jpg', caption: 'Reporte para el cliente' },
    ],
    featured: true,
  },
  {
    id: 'telesecundaria-julian-carrillo',
    cvOrder: 6,
    cvSummary:
      'Avisos, boletín escolar descargable en PDF, calendario imprimible y en .ics, actividades, eventos y gráficas de avance del grupo.',
    cvTech: ['React', 'TypeScript', 'jsPDF'],
    title: 'Sitio web de la Telesecundaria Julián Carrillo',
    description:
      'Sitio informativo para una escuela telesecundaria: avisos, boletín escolar en PDF, calendario del ciclo, actividades, eventos cívicos, gráficas de avance del grupo y galería, pensado para que las familias encuentren todo en un solo lugar.',
    status: 'En desarrollo',
    content: [
      {
        type: 'paragraph',
        text: 'La idea de este sitio es sencilla: que padres, alumnos y maestros tengan un lugar claro donde consultar los avisos de la escuela, las fechas importantes y lo que se hace en clase, en lugar de depender solo de mensajes sueltos en grupos de WhatsApp. Lo hice con un diseño colorido y amigable, con ilustraciones en vez de fotos de los alumnos para cuidar su privacidad.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/tele-boletin.jpg',
        alt: 'Página del Boletín Escolar con buscador, filtros por año y categoría',
        caption: 'Boletín Escolar: buscador, filtros por año y categoría, y descarga de cada boletín en PDF.',
      },
      {
        type: 'paragraph',
        text: 'Cada sección tiene su listado con buscador y filtros, y su página de detalle. El boletín escolar se puede descargar como PDF generado en el navegador con jsPDF, y el calendario tiene vista de mes o de lista, se puede imprimir y descargar como archivo .ics para agregarlo al calendario del celular.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/tele-calendario.jpg',
        alt: 'Calendario escolar con vista mensual y acciones rápidas',
        caption: 'Calendario del ciclo escolar con vista de mes o lista, impresión y descarga en .ics.',
      },
      {
        type: 'paragraph',
        text: 'También incluí una sección de seguimiento con gráficas sencillas del avance del grupo (por ejemplo, comprensión lectora antes y después de una estrategia), para compartir resultados con las familias de forma clara. Las fotos de la galería llevan directo a la actividad o evento al que pertenecen.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/tele-seguimiento.jpg',
        alt: 'Sección de seguimiento con barras de avance y comparativo antes y después',
        caption: 'Seguimiento y avances del grupo, con comparativo antes y después.',
      },
    ],
    highlights: [
      'Página de inicio con carrusel de avisos y accesos rápidos a cada sección.',
      'Boletín escolar con buscador, filtros por año y categoría, y descarga en PDF con jsPDF.',
      'Calendario escolar con vista de mes o lista, impresión y descarga en formato .ics.',
      'Actividades escolares y eventos cívicos, cada uno con su página de detalle.',
      'Gráficas de estudio para mostrar el avance del grupo de forma sencilla.',
      'Galería enlazada a la actividad, evento o aviso de cada foto.',
      'Sección "Nosotros" con misión, visión, valores y ejes de trabajo.',
      'Diseño adaptable a celular e ilustraciones en lugar de fotos de alumnos.',
    ],
    categoryId: 'desarrollo-web',
    tags: ['React', 'TypeScript', 'Vite', 'TailwindCSS', 'jsPDF'],
    image: '/images/projects/gallery/tele-inicio.jpg',
    repoUrl: 'https://github.com/CesarEMToledo/Pagina-de-Telesecundaria',
    gallery: [
      { image: '/images/projects/gallery/tele-inicio.jpg', caption: 'Inicio con carrusel de avisos' },
      { image: '/images/projects/gallery/tele-actividades.jpg', caption: 'Actividades escolares' },
      { image: '/images/projects/gallery/tele-boletin.jpg', caption: 'Boletín escolar' },
      { image: '/images/projects/gallery/tele-calendario.jpg', caption: 'Calendario escolar' },
      { image: '/images/projects/gallery/tele-graficas.jpg', caption: 'Gráficas de estudios' },
      { image: '/images/projects/gallery/tele-celular.jpg', caption: 'Vista en celular' },
    ],
    featured: true,
  },
  {
    id: 'mudanza-plaza-comunitaria',
    title: 'Mudanza de una plaza comunitaria: red, electricidad y equipos',
    description:
      'Apoyo en el traslado de una plaza comunitaria del IEEA: desconexión y reinstalación de la red, cableado eléctrico para las computadoras y configuración de los equipos.',
    status: 'Terminado',
    content: [
      {
        type: 'paragraph',
        text: 'En 2026 cambiamos de lugar una plaza comunitaria, y me tocó apoyar en todo el proceso junto con mis compañeros. En el lugar anterior desconectamos el cableado y la red de internet, y cargamos el material y el mobiliario.',
      },
      {
        type: 'paragraph',
        text: 'En el lugar nuevo se puso el cableado eléctrico para las computadoras, se volvió a conectar la red de internet y se configuraron los equipos.',
      },
    ],
    highlights: [
      'Desconexión del cableado y de la red en el lugar anterior.',
      'Cableado eléctrico para las computadoras en el lugar nuevo.',
      'Reinstalación de la red de internet y configuración de los equipos.',
      'Carga y traslado del material y el mobiliario, en equipo.',
    ],
    categoryId: 'domotica',
    tags: ['Redes', 'Cableado eléctrico', 'Configuración de equipos'],
    image: '/images/projects/gallery/plaza-red.jpg',
    experienceId: 'exp-ieea',
    featured: true,
  },
  {
    id: 'paraje-huasteco',
    cvTitle: 'Paraje Huasteco',
    cvOrder: 7,
    cvSummary:
      'Guía turística móvil de la Huasteca Potosina: mapa, lugares cerca de ti, estado de los parajes, transporte y anuncios de negocios locales, con datos de ejemplo.',
    cvTech: ['Next.js', 'MapLibre'],
    title: 'Paraje Huasteco — Guía turística de la Huasteca Potosina',
    description:
      'App web pensada para el celular que reúne parajes, hospedaje, comida, recuerdos, tours y transporte de la Huasteca, con mapa, "cerca de ti" y un espacio para que los negocios locales se anuncien.',
    status: 'Prototipo funcional',
    content: [
      {
        type: 'paragraph',
        text: 'Paraje Huasteco nace de algo que vivo en Ciudad Valles: la Huasteca Potosina recibe muchísimos visitantes, pero la información está dispersa en páginas de Facebook, grupos de WhatsApp y recomendaciones de boca en boca. La idea es una sola app, hecha para usarse en el celular, donde el turista encuentre qué visitar cerca de donde está, si un lugar está abierto o cerrado por lluvias, cómo llegar y dónde comer o dormir, y donde los negocios locales puedan anunciarse de forma accesible.',
      },
      {
        type: 'paragraph',
        text: 'Hoy es un prototipo funcional que todavía no está publicado: ya se puede navegar por las pantallas principales y la lógica de ubicación funciona, con datos de ejemplo (los textos entre corchetes y los recuadros de "Foto" son marcadores que se llenarán con negocios y fotos reales). El siguiente paso es pasarla a una base de datos real.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/paraje-explorar.jpg',
        alt: 'Pantallas de Explorar, Cerca de ti y Tours de un día en Paraje Huasteco',
        caption: 'Explorar por categoría, lo que hay cerca de tu ubicación y tours de un día.',
      },
      {
        type: 'paragraph',
        text: 'La pantalla de inicio pregunta "¿A dónde te lleva la Huasteca hoy?" y deja elegir entre parajes, hospedaje, comida, recuerdos y tours, con filtros de distancia, calificación, precio y "abierto ahora". "Lo mejor cerca de ti" ordena los lugares por distancia a la ubicación del teléfono (o a un punto que elija la persona) usando la fórmula de haversine.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/paraje-lugares.jpg',
        alt: 'Ficha de la Cascada de Tamul abierta y ficha de Puente de Dios cerrada temporalmente por lluvias',
        caption: 'Ficha de cada lugar con horario, cómo llegar y su estado: abierto, o cerrado por lluvias con aviso de riesgo.',
      },
      {
        type: 'paragraph',
        text: 'Cada lugar tiene su ficha con fotos, horario, dirección, cómo llegar y botones para pedir informes o apartar una visita por WhatsApp. Lo que más me importaba es la seguridad: el administrador de un paraje puede marcarlo como cerrado (por ejemplo, cuando el río crece por lluvias) y la app lo muestra en rojo con un aviso de riesgo; los visitantes también pueden reportar si un lugar está cerrado y ese reporte caduca solo.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/paraje-transporte-viajes.jpg',
        alt: 'Pantallas de transporte con rutas, agencias de viajes y detalle de un viaje',
        caption: 'Transporte público con las rutas que te sirven, agencias de viajes y el itinerario de cada paquete.',
      },
      {
        type: 'paragraph',
        text: 'Para moverse, la sección de Transporte busca qué rutas te llevan de donde estás a donde vas (urbano, foráneos y estado de carreteras con reportes de la comunidad), y la de Agencias muestra paquetes y tours con su itinerario día por día.',
      },
      {
        type: 'image',
        image: '/images/projects/gallery/paraje-negocios.jpg',
        alt: 'Pantallas de Anuncia tu negocio, Novedades en la Huasteca y perfil',
        caption: 'Anuncia tu negocio con planes mensuales, espacio institucional para obras y perfil del usuario.',
      },
      {
        type: 'paragraph',
        text: 'El modelo para sostenerla está pensado desde el inicio: los negocios se anuncian con un plan mensual sencillo (el primer mes gratis), hay espacios patrocinados y una sección institucional neutral para que un gobierno o institución publique obras y programas, siempre con su atribución visible. Todo con una identidad visual huasteca: verde selva y cenefas inspiradas en el bordado tének.',
      },
    ],
    highlights: [
      'Explorar por categorías (parajes, hospedaje, comida, recuerdos y tours) con filtros de distancia, calificación, precio y "abierto ahora".',
      '"Lo mejor cerca de ti": ordena por cercanía a la ubicación del teléfono (fórmula de haversine) o a un punto que elija la persona.',
      'Mapa interactivo de la Huasteca con MapLibre y geocodificación de direcciones con OpenStreetMap (Nominatim).',
      'Estado de cada lugar: horarios, cierres temporales por lluvias o mantenimiento y reportes de la comunidad que caducan solos.',
      'Transporte: rutas y sistemas de transporte, autobuses foráneos y reportes de carreteras (fallas, accidentes, tráfico).',
      'Agencias de viajes y tours de un día, con contacto directo por WhatsApp.',
      '"Anúnciate": formulario para que cualquier negocio registre su ficha, precios y plan mensual (primer mes gratis).',
      'Espacio institucional neutral para obras y programas de gobierno o patrocinadores, siempre con atribución visible.',
      'Diseño con identidad huasteca: verde selva y cenefas inspiradas en el bordado tének.',
      'Siguiente etapa: migrar los datos a Supabase con PostGIS para búsquedas por radio en la base de datos.',
    ],
    categoryId: 'desarrollo-web',
    tags: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'MapLibre', 'OpenStreetMap'],
    image: '/images/projects/gallery/paraje-portada.jpg',
    gallery: [
      { image: '/images/projects/gallery/paraje-inicio.jpg', caption: 'Inicio: ¿A dónde te lleva la Huasteca hoy?' },
      { image: '/images/projects/gallery/paraje-cerca.jpg', caption: 'Lo que hay cerca de tu ubicación' },
      { image: '/images/projects/gallery/paraje-lugar.jpg', caption: 'Ficha de un paraje' },
      { image: '/images/projects/gallery/paraje-cierre.jpg', caption: 'Cierre temporal por lluvias con aviso de riesgo' },
      { image: '/images/projects/gallery/paraje-transporte.jpg', caption: 'Transporte: rutas que te sirven' },
      { image: '/images/projects/gallery/paraje-agencias.jpg', caption: 'Agencias de viajes' },
      { image: '/images/projects/gallery/paraje-viaje.jpg', caption: 'Itinerario de un viaje' },
      { image: '/images/projects/gallery/paraje-anunciate.jpg', caption: 'Anuncia tu negocio' },
      { image: '/images/projects/gallery/paraje-obras.jpg', caption: 'Novedades en la Huasteca' },
    ],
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
