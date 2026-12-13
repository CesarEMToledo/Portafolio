/**
 * Certificate categories (tabs) and certificate cards for the
 * "Certificados" section.
 *
 * To add a new category: push `{ id, label }` to `certificateCategories`
 * (only add a category once it has at least one certificate, so no tab
 * shows up empty — e.g. "Redes" o "Domótica" cuando tengas uno).
 *
 * To add a certificate: put the PDF in `public/certificados/<slug>.pdf`
 * and an image of it in `public/certificados/img/<slug>.jpg` (it is
 * used for the card thumbnail and the "Vista previa" modal), then push
 * an object here. A Google Drive share link also works as `fileUrl`
 * (see `src/lib/googleDrive.ts`) if you'd rather not store the file in
 * the repo. `instructor` is optional and only needed when whoever
 * taught the course isn't the same as `issuer` (the platform).
 *
 * Ordered newest first inside each category.
 */
import type { Certificate, CertificateCategory } from '../types'

export const certificateCategories: CertificateCategory[] = [
  { id: 'web', label: 'Desarrollo Web' },
  { id: 'logica', label: 'Lógica y Programación' },
  { id: 'db', label: 'Bases de Datos' },
  { id: 'soporte', label: 'Soporte Técnico' },
  { id: 'gestion', label: 'Gestión de Proyectos' },
  { id: 'diseno', label: 'Diseño UX' },
  { id: 'blandas', label: 'Habilidades Blandas' },
]

const cert = (
  slug: string,
  data: Omit<Certificate, 'id' | 'fileUrl' | 'image'>,
): Certificate => ({
  id: `cert-${slug}`,
  fileUrl: `/certificados/${slug}.pdf`,
  image: `/certificados/img/${slug}.jpg`,
  ...data,
})

export const certificates: Certificate[] = [
  // Desarrollo Web
  cert('introduccion-web', { title: 'Introducción a la Web: Historia y Funcionamiento de Internet', issuer: 'Platzi', categoryId: 'web', date: 'Feb 2023', hours: 12 }),
  cert('git-github', { inCv: true, title: 'Curso Profesional de Git y GitHub', issuer: 'Platzi', categoryId: 'web', date: 'Nov 2022', hours: 22 }),
  cert('freelancer-web', { title: 'Cómo ser un Freelancer Exitoso para Diseño y Desarrollo Web', issuer: 'Udemy', instructor: 'Juan Pablo De la Torre Valdez', categoryId: 'web', date: 'Oct 2022', hours: 5 }),
  cert('seo', { inCv: true, title: 'SEO y Posicionamiento Web para Desarrolladores', issuer: 'Udemy', instructor: 'Víctor Robles', categoryId: 'web', date: 'Oct 2022', hours: 7 }),
  cert('bootstrap-5', { inCv: true, title: 'Bootstrap 5 desde cero + HTML, CSS, Flexbox, Sass, Git y JS', issuer: 'Udemy', instructor: 'Ignacio Bluuweb', categoryId: 'web', date: 'Ago 2022', hours: 52 }),
  cert('master-css', { inCv: true, title: 'Master en CSS: Responsive, Sass, Flexbox, Grid y Bootstrap', issuer: 'Udemy', instructor: 'Víctor Robles', categoryId: 'web', date: 'Jun 2022', hours: 20.5 }),

  // Lógica y Programación
  cert('pensamiento-logico-lenguajes', { title: 'Pensamiento Lógico: Lenguajes de Programación', issuer: 'Platzi', categoryId: 'logica', date: 'Ene 2023', hours: 12 }),
  cert('pensamiento-logico-estructuras', { title: 'Pensamiento Lógico: Funciones y Estructuras de Control', issuer: 'Platzi', categoryId: 'logica', date: 'Dic 2022', hours: 12 }),
  cert('pensamiento-logico-algoritmos', { inCv: true, title: 'Pensamiento Lógico: Algoritmos y Diagramas de Flujo', issuer: 'Platzi', categoryId: 'logica', date: 'Oct 2022', hours: 12 }),
  cert('fundamentos-logica-programacion', { title: 'Fundamentos y Lógica de Programación — Bootcamp 2022', issuer: 'Udemy', instructor: 'Jeovani Martínez', categoryId: 'logica', date: 'Jun 2022', hours: 7.5 }),

  // Bases de Datos
  cert('sql-principiantes', { inCv: true, title: 'SQL para Principiantes: Curso Práctico', issuer: 'Udemy', instructor: 'Gabriel Moroni', categoryId: 'db', date: 'Abr 2023', hours: 5 }),

  // Soporte Técnico
  cert('mantenimiento-computo', { inCv: true, title: 'Mantenimiento y Reparación de Equipos de Cómputo desde Cero', issuer: 'Udemy', instructor: 'John Álvarez', categoryId: 'soporte', date: 'Ene 2023', hours: 12 }),
  cert('computacion-basica', { title: 'Curso de Computación Básica', issuer: 'Platzi', categoryId: 'soporte', date: 'Sep 2022', hours: 14 }),

  // Gestión de Proyectos
  cert('scrum-master-product-owner', { inCv: true, title: 'Scrum Master y Product Owner — Certificación 2023', issuer: 'Udemy', instructor: 'Tawoc Educación', categoryId: 'gestion', date: 'May 2023', hours: 17.5 }),
  cert('mba-habilidades-gerenciales', { title: 'MBA — Habilidades Gerenciales I', issuer: 'Udemy', instructor: 'Héctor Peña', categoryId: 'gestion', date: 'Ago 2022', hours: 3 }),
  cert('scrum-master-agil', { title: 'Scrum Master + Liderar Equipos Scrum y Ágil', issuer: 'Udemy', instructor: 'Fabián Schwartz', categoryId: 'gestion', date: 'Ago 2022', hours: 3 }),

  // Diseño UX
  cert('ux-writing', { inCv: true, title: 'UX Writing: Diseño de Contenido y Experiencia de Usuario', issuer: 'Udemy', instructor: 'Espacio UX — Javier Cañas', categoryId: 'diseno', date: 'Sep 2022', hours: 5.5 }),

  // Habilidades Blandas
  cert('comunicacion-efectiva', { inCv: true, title: 'Curso de Comunicación Efectiva', issuer: 'Platzi', categoryId: 'blandas', date: 'Oct 2022', hours: 12 }),
  cert('prevencion-burnout', { title: 'Audiocurso de Prevención del Burnout', issuer: 'Platzi', categoryId: 'blandas', date: 'Sep 2022', hours: 5 }),
  cert('improvisacion', { title: 'Curso de Improvisación para la Vida', issuer: 'Platzi', categoryId: 'blandas', date: 'Sep 2022', hours: 13 }),
  cert('inteligencia-emocional', { title: 'Método 333: Aprende y Fortalece tu Inteligencia Emocional', issuer: 'Udemy', instructor: 'O. Rigal', categoryId: 'blandas', date: 'Jun 2022', hours: 2.5 }),
]
