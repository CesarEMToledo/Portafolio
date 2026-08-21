/**
 * Work-experience timeline and formal education, shown in the
 * "Experiencia y Educación" section. `experience` is rendered newest
 * first — keep new entries at the top of the array and set
 * `current: true` on your present role.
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
      'Formación de asesores educativos: capacitaciones, material didáctico y seguimiento a los círculos de estudio.',
      'Enlace de Contraloría de la coordinación: minutas, reportes de voluntariado y control documental.',
      'Responsable integral del Servicio Social universitario, desde el reclutamiento hasta la titulación.',
      'Soporte de TI, inventario de módulos educativos y apoyo administrativo/multimedia de la coordinación.',
    ],
    summary:
      'Ingresé a la coordinación de Ciudad Valles del Instituto Estatal de Educación para Adultos (IEEA) como Prestador de Servicios (PVS) enfocado en la formación de asesores educativos, pero mis funciones crecieron rápidamente mucho más allá de ese rol original. Hoy también soy el enlace y encargado de la Contraloría de la coordinación, el responsable de los informes de voluntariado, del inventario de las Plazas Comunitarias y de las oficinas de la Coordinación de Zona, el encargado del programa de Servicio Social del Tecnológico y el apoyo de informática de todo el personal — cubriendo, en la práctica, tanto la parte pedagógica como la administrativa y técnica de la operación. Siempre que he podido, he buscado automatizar lo que antes era manual: diseñé una hoja de cálculo con fórmulas que agilizó el registro del Servicio Social, desarrollé una página web para apoyar las capacitaciones de los prestadores, y actualmente construyo una PWA con base de datos propia para poder llevar ese registro desde cualquier lugar.',
    achievements: [
      'Diseñé una hoja de cálculo con fórmulas que automatizó gran parte del registro del Servicio Social, reduciendo tiempo de captura y errores.',
      'Desarrollé una página web informativa para apoyar las capacitaciones de los prestadores de Servicio Social.',
      'Actualmente en desarrollo de una PWA con base de datos propia para digitalizar por completo el registro del Servicio Social, con acceso desde cualquier dispositivo.',
      'Asumí, con el tiempo, responsabilidades muy por encima de mi puesto original de PVS: Contraloría, informes de voluntariado, Servicio Social, inventario de módulos y soporte técnico de toda la coordinación.',
    ],
    taskDetails: [
      'Formación: tomo las capacitaciones de la coordinación estatal, elaboro presentaciones a partir de ellas e imparto las formaciones con el material creado, dando seguimiento a las asesorías en los círculos de estudio.',
      'Contraloría: asisto a las reuniones, apoyo en el prellenado de las minutas, reviso las entregadas por cada plaza, y me encargo de escanearlas y enviarlas.',
      'Informes de voluntariado: elaboro el listado de voluntarios por microrregión, redacto y valido con dirección los 12 informes de cada voluntario, los envío o imprimo para firma, recolecto y cotejo la documentación, la escaneo y elaboro el oficio de envío.',
      'Servicio Social: recluto y explico el proceso a los estudiantes, los capacito, recibo y cotejo su papelería, digitalizo cada expediente, doy seguimiento a su avance y, al concluir, elaboro cartas de aceptación/terminación, certificados y reconocimientos.',
      'Inventario y logística: recolecto y controlo el inventario de las Plazas Comunitarias, llevo el inventario de materiales de las oficinas de la Coordinación de Zona, elaboro los vales de entrega de los módulos educativos, controlo el material que llega de dirección y lo distribuyo por microrregión, y preparo la sala de juntas para las reuniones de la coordinación.',
      'Soporte técnico: brindo soporte remoto y presencial, doy mantenimiento y reparación a los equipos de cómputo, y apoyo en la restauración de servicios como luz o internet en las plazas.',
      'Apoyo general: edición de fotografías, diseño de material publicitario, volanteo y difusión, acompañamiento a eventos, elaboración de oficios y solicitudes de material.',
    ],
    highlights: [
      'Mis funciones evolucionaron de apoyar solo en la formación de asesores a cubrir prácticamente toda la operación administrativa, técnica y de TI de la coordinación.',
      'Soy el único punto de contacto de informática para toda la coordinación, sin presupuesto dedicado para refacciones — resolviendo la mayoría de los problemas con los recursos disponibles.',
    ],
    proposals: [
      'Propuse y desarrollé una hoja de cálculo automatizada y una página web para optimizar el proceso de Servicio Social, que ahora estoy llevando a una PWA con base de datos propia.',
      'Propuse mejoras al registro de horarios de atención de las plazas y al protocolo de restauración de servicios (luz/internet) cuando fallan.',
    ],
  },
  {
    id: 'exp-ine',
    period: 'Abr - Jun 2022',
    role: 'Capturista de Junta Distrital (Proceso Electoral)',
    organization: 'INE — Instituto Nacional Electoral',
    bullets: [
      'Captura y registro de información en la base de datos de la Junta Distrital durante el proceso electoral.',
      'Apoyo en la elaboración de paquetes electorales y de paquetes de sanidad (cierre del periodo de pandemia).',
      'Conteo de votos, elaboración de reportes y recepción de llamadas de reporte.',
      'Impresión de material informativo (trípticos) y preparación de la sala de juntas.',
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
      'Desarrollo de una plataforma web para la creación y publicación de eventos institucionales.',
      'Registro de cronogramas, cursos y asistencias de los participantes.',
      'Administración de listas de participantes por rol: edecanes, apoyos, conferencistas y maestros de curso.',
      'Registro en línea de las personas interesadas en asistir a los eventos.',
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
  },
]

/** Short courses / capacitaciones listed under the education block. */
export const courses: CourseItem[] = [
  { id: 'course-web', title: 'Desarrollo Web Moderno' },
  { id: 'course-db', title: 'Bases de Datos y SQL' },
  { id: 'course-net', title: 'Redes e Infraestructura' },
  { id: 'course-hw', title: 'Mantenimiento de Hardware' },
]
