/**
 * Work-experience timeline and formal education, shown in the
 * "Experiencia y Educación" section. `experience` is rendered newest
 * first — keep new entries at the top of the array and set
 * `current: true` on your present role.
 *
 * `bullets` follows the same resume-style writing convention as the
 * CV (Harvard OCS format):
 * short, verb-led, fact-based phrases, no filler adjectives. Present
 * tense for the current role, past tense for finished ones — keep
 * new bullets consistent with that.
 *
 * The extra detail fields (`achievements`, `taskDetails`, `highlights`,
 * `proposals`) power each role's "Ver más" detail page
 * (`/experiencia/:id`). All entries below have real content —
 * `bullets` (shown directly on the timeline) too. None of the four
 * detail fields are required — a role that doesn't have one (e.g.
 * `exp-ine` and `exp-cozcyt` have no `achievements`/`proposals`) just
 * skips that card on its detail page; only add a field once you have
 * something real to put in it.
 *
 * There used to be an `exp-freelance` entry here (freelance work under
 * the Tamux - Tech & Gaming brand) — removed from the timeline by
 * request. The `tamux-tech-gaming` project that linked to it was later
 * removed from `projects.ts` too, along with `portafolio-personal`,
 * when the "Proyectos" list was trimmed down to just the 5 real
 * projects the site now shows.
 */
import type { CourseItem, EducationItem, ExperienceItem } from '../types'

export const experience: ExperienceItem[] = [
  {
    id: 'exp-ieea',
    period: '2023 - Actualidad',
    role: 'PVS de Formación — Contraloría, TI y Gestión de Coordinación',
    organization: 'IEEA',
    location: 'Ciudad Valles, SLP',
    current: true,
    bullets: [
      'Automatiza el registro del Servicio Social mediante una hoja de cálculo con fórmulas, para agilizar la captura y evitar errores.',
      'Mantiene un sitio web de apoyo al Servicio Social y Tlali, plataforma web en línea que digitaliza el control de prestadores, adultos y personal.',
      'Administra el Servicio Social universitario de principio a fin y funge como enlace de Contraloría de la coordinación.',
      'Brinda soporte técnico: mantenimiento de equipos, resolución de fallas de conectividad y, en 2026, apoyo en la mudanza de una plaza comunitaria (cableado eléctrico, red e instalación de equipos).',
      'Apoya en el control de módulos educativos y de voluntarios: inventario y actualización mensual, informes mensuales y anuales, oficios a dirección y digitalización de documentos.',
      'Desde 2026 realiza visitas de calidad a las asesorías y elabora los reportes correspondientes.',
    ],
    cvBullets: [
      'Formación de asesores: tomo las capacitaciones estatales, preparo el material e imparto las formaciones.',
      'Desarrollo y mantengo Tlali, sistema web en línea que digitaliza el control del Servicio Social y del personal: cartas automáticas, expedientes digitales, metas y reportes.',
      'Administro el Servicio Social universitario: reclutamiento, capacitación, cotejo y digitalización de expedientes, seguimiento y cartas de término.',
      'Enlace de Contraloría: apoyo en reuniones y minutas, reviso las entregadas por cada plaza y las digitalizo.',
      'Control de voluntarios: registro anual de activos por microrregión, 12 informes mensuales por voluntario, lista de bajas y continuidad, oficios a dirección.',
      'Control de módulos educativos (con un compañero y mi jefe): inventario y actualización mensual, vales de entrega y distribución por microrregión.',
      'Desde 2026 realizo visitas de calidad a las asesorías y elaboro los reportes con base en los educandos.',
      'Soporte técnico remoto y presencial, mantenimiento de equipos y apoyo con fallas de luz e internet en las plazas.',
      'En 2026 apoyé en la mudanza de una plaza comunitaria: desmontaje y reinstalación de la red, cableado eléctrico para las computadoras y configuración de equipos.',
    ],
    summary:
      'Ingresé a la coordinación de Ciudad Valles del Instituto Estatal de Educación para Adultos (IEEA) como Prestador de Servicios (PVS) enfocado en la formación de asesores educativos, pero mis funciones crecieron rápidamente mucho más allá de ese rol original. Hoy también soy el enlace de la Contraloría de la coordinación, me encargo de los informes de voluntariado y, junto con un compañero y mi jefe, del control de los módulos educativos; llevo el inventario de las Plazas Comunitarias y de las oficinas de la Coordinación de Zona, hago las visitas de calidad a las asesorías, soy el encargado del programa de Servicio Social del Tecnológico y el apoyo de informática del personal, así que me ha tocado aprender un poco de todo: la parte pedagógica, la administrativa y la técnica. Siempre que he podido, he buscado automatizar lo que antes era manual: diseñé una hoja de cálculo con fórmulas que agilizó el registro del Servicio Social, desarrollé una página web para apoyar las capacitaciones de los prestadores, y después construí Tlali, una plataforma web con base de datos propia que ya está en línea y concentra el control del Servicio Social y del personal desde cualquier dispositivo.',
    achievements: [
      'Diseñé una hoja de cálculo con fórmulas que automatizó gran parte del registro del Servicio Social, para agilizar la captura y evitar errores.',
      'Desarrollé una página web informativa para apoyar las capacitaciones de los prestadores de Servicio Social.',
      'Desarrollé Tlali, una plataforma web en línea que digitaliza el registro del Servicio Social y del personal: cartas automáticas, expedientes digitales, metas y reportes desde cualquier dispositivo.',
      'Con el tiempo fui sumando responsabilidades a mi puesto original de PVS: Contraloría, informes de voluntariado, Servicio Social, control de módulos, visitas de calidad y soporte técnico.',
      'En 2026 apoyé en la mudanza de una plaza comunitaria: desmontar y reinstalar la red de internet, poner el cableado eléctrico para las computadoras y dejar los equipos configurados.',
    ],
    taskDetails: [
      'Formación: tomo las capacitaciones de la coordinación estatal, elaboro presentaciones a partir de ellas e imparto las formaciones con el material creado, dando seguimiento a las asesorías en los círculos de estudio.',
      'Contraloría: asisto a las reuniones, apoyo en el prellenado de las minutas, reviso las entregadas por cada plaza, y me encargo de escanearlas y enviarlas.',
      'Módulos educativos: junto con un compañero y mi jefe movemos los módulos entre plazas; yo llevo el inventario y envío la actualización cada mes.',
      'Control de voluntarios: recolecto cada año quiénes están activos, con su rol y microrregión, y apoyo con la lista de bajas y continuidad de fin de año.',
      'Calidad (desde 2026): visito las asesorías de las microrregiones y elaboro reportes detallados con base en los educandos.',
      'Informes de voluntariado: elaboro el listado de voluntarios por microrregión, redacto y valido con dirección los 12 informes de cada voluntario, los envío o imprimo para firma, recolecto y cotejo la documentación, la escaneo y elaboro el oficio de envío.',
      'Servicio Social: recluto y explico el proceso a los estudiantes, los capacito, recibo y cotejo su papelería, digitalizo cada expediente, doy seguimiento a su avance y, al concluir, elaboro cartas de aceptación/terminación, certificados y reconocimientos.',
      'Inventario y logística: recolecto y controlo el inventario de las Plazas Comunitarias, llevo el inventario de materiales de las oficinas de la Coordinación de Zona, elaboro los vales de entrega de los módulos educativos, controlo el material que llega de dirección y lo distribuyo por microrregión, y preparo la sala de juntas para las reuniones de la coordinación.',
      'Soporte técnico: brindo soporte remoto y presencial, doy mantenimiento y reparación a los equipos de cómputo, y apoyo en la restauración de servicios como luz o internet en las plazas.',
      'Mudanza de plaza comunitaria (2026): carga del material y mobiliario, desconexión del cableado y la red en el lugar anterior, instalación eléctrica para las computadoras, conexión de la red de internet y configuración de los equipos en el nuevo lugar.',
      'Apoyo general: edición de fotografías, diseño de material publicitario, volanteo y difusión, acompañamiento a eventos, elaboración de oficios y solicitudes de material.',
    ],
    highlights: [
      'Mis funciones crecieron de apoyar en la formación de asesores a apoyar también en la parte administrativa, técnica y de TI de la coordinación.',
      'Atiendo la mayoría de los problemas de informática de la coordinación con los recursos disponibles, sin presupuesto dedicado para refacciones.',
    ],
    proposals: [
      'Propuse y desarrollé una hoja de cálculo automatizada y una página web para optimizar el proceso de Servicio Social, y que después evolucionaron a Tlali, una plataforma completa de gestión educativa.',
      'Propuse mejoras al registro de horarios de atención de las plazas y al protocolo de restauración de servicios (luz/internet) cuando fallan.',
    ],
  },
  {
    id: 'exp-ine',
    period: 'Abr - Jun 2022',
    role: 'Capturista de Junta Distrital (Proceso Electoral)',
    organization: 'INE — Instituto Nacional Electoral',
    bullets: [
      'Capturó y validó información en la base de datos de la Junta Distrital durante el proceso electoral.',
      'Apoyó en la elaboración de paquetes electorales y de sanidad, bajo los protocolos vigentes de cierre de pandemia.',
      'Realizó el conteo de votos, la elaboración de reportes y la recepción de llamadas de reporte de las casillas.',
      'Imprimió material informativo (trípticos) y preparó la sala de juntas para las reuniones de la Junta.',
    ],
    cvBullets: [
      'Capturé y validé información en la base de datos de la Junta Distrital durante el proceso electoral.',
      'Apoyé en la preparación de paquetes electorales y de sanidad, el conteo de votos y la generación de reportes con tiempos de entrega estrictos.',
    ],
    summary:
      'Participé como capturista de la Junta Distrital del INE durante el proceso electoral de abril a junio de 2022, en un puesto operativo de alta exigencia y tiempos estrictos. Apoyé en la captura y el registro de información en la base de datos, en la elaboración de paquetes electorales y de sanidad (todavía bajo protocolos del cierre de la pandemia), y en el conteo de votos y la generación de reportes — una experiencia breve pero intensa que reforzó mi capacidad de trabajar bajo presión, con precisión y en equipo, dentro de procesos con reglas y plazos muy estrictos.',
    taskDetails: [
      'Captura de datos: registro y validación de información en la base de datos de la Junta Distrital.',
      'Logística electoral: apoyo en la elaboración de paquetes electorales y de paquetes de sanidad para las casillas.',
      'Cómputo y reportes: conteo de votos, elaboración de reportes y recepción de llamadas de reporte de las casillas.',
      'Apoyo administrativo: impresión de trípticos informativos y preparación de la sala de juntas para las reuniones de la Junta.',
    ],
    highlights: [
      'Formé parte del personal operativo de un proceso electoral federal, un entorno que exige alta precisión y manejo estricto de tiempos.',
    ],
  },
  {
    id: 'exp-cozcyt',
    period: 'Ago 2020 - Ene 2021',
    role: 'Servicio Social y Residencia Profesional — Plataforma de Gestión de Eventos',
    organization: 'Consejo Zacatecano de Ciencia, Tecnología e Innovación (COZCyT)',
    bullets: [
      'Desarrolló una plataforma web para la creación y publicación de eventos institucionales.',
      'Registró cronogramas, cursos y asistencias de los participantes.',
      'Administró listas de participantes por rol: edecanes, apoyos, conferencistas y maestros de curso.',
      'Habilitó el registro en línea de las personas interesadas en asistir a los eventos.',
    ],
    cvBullets: [
      'Formé parte del equipo que desarrolló una plataforma web para crear y publicar eventos institucionales, con cronograma y cursos.',
      'Control de asistencias y listas de participantes por rol (edecanes, apoyos, conferencistas y maestros), y registro en línea de asistentes.',
    ],
    summary:
      'Realicé mi servicio social y residencia profesional en el Consejo Zacatecano de Ciencia, Tecnología e Innovación (COZCyT), de agosto de 2020 a enero de 2021, como parte de un equipo enfocado en desarrollar una plataforma web para la gestión de eventos institucionales. El sistema permitía crear y publicar eventos, registrar el cronograma y los cursos que se impartían dentro de cada uno, y llevar el control de asistencias de los participantes — además de administrar listas independientes según el rol de cada persona dentro del evento: edecanes, apoyos, conferencistas y maestros que impartían los cursos, así como el registro abierto de quienes solo asistían.',
    taskDetails: [
      'Gestión de eventos: apoyé en el desarrollo de los módulos para crear y publicar los eventos dentro de la plataforma.',
      'Cronograma y cursos: la plataforma permitía registrar el cronograma general de cada evento junto con los cursos que se impartían en él.',
      'Asistencias: se llevaba el control de asistencia de las personas inscritas a cada curso o evento.',
      'Participantes por rol: se manejaban listas separadas de participantes según su función dentro del evento — edecanes, apoyos, conferencistas y maestros de curso.',
      'Registro de asistentes: las personas interesadas podían registrarse directamente a los eventos publicados desde la plataforma.',
    ],
  },
]

export const education: EducationItem[] = [
  {
    id: 'edu-tecnm',
    period: '2016 - 2021',
    degree: 'Ingeniería en Sistemas Computacionales',
    institution: 'TecNM - Instituto Tecnológico de Ciudad Valles',
    credential: 'Titulado (2021)',
    license: { number: '12523962', verifyUrl: 'https://www.gob.mx/cedulaprofesional' },
  },
]

/** Short courses / capacitaciones listed under the education block. */
export const courses: CourseItem[] = [
  { id: 'course-web', title: 'Desarrollo Web Moderno' },
  { id: 'course-db', title: 'Bases de Datos y SQL' },
  { id: 'course-net', title: 'Redes e Infraestructura' },
  { id: 'course-hw', title: 'Mantenimiento de Hardware' },
]
