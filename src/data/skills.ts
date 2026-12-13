/**
 * "Habilidades y Tecnologías" section data: the auto-scrolling
 * "Tecnologías que uso" belt (`techStack`, see `TechMarquee.tsx`),
 * plus the two skill lists — `skills` for hard/technical skills
 * (still shown as progress bars) and `softSkills` for soft skills
 * (shown as a plain bullet list, no bars/percentages) — same split
 * the CV uses ("Habilidades Técnicas" / "Habilidades Blandas"),
 * rendered as separate cards in `Experience.tsx`. Add a new skill by
 * pushing `{ label, value }` to whichever array fits — `value` (0-100)
 * still drives the bar width for `skills`, but is unused for
 * `softSkills` since those render as a plain list; it's kept on the
 * type anyway so a soft skill can move to `skills` (or the list can
 * switch back to bars) without a shape change. Add a new technology by
 * pushing `{ name, icon, colorClass }` — icons come from the
 * `react-icons` package (https://react-icons.github.io/react-icons).
 */
import type { SkillItem, TechItem } from '../types'
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiMysql,
  SiGit,
  SiTailwindcss,
  SiVite,
  SiFirebase,
  SiLinux,
  SiFigma,
  SiPostgresql,
  SiPrisma,
  SiExpo,
  SiFastify,
} from 'react-icons/si'
import { FaWindows, FaFileWord, FaFileExcel, FaChartBar } from 'react-icons/fa'
import { HiOutlinePaintBrush, HiOutlineFilm, HiOutlinePresentationChartBar } from 'react-icons/hi2'

export const skills: SkillItem[] = [
  { label: 'Desarrollo Web', value: 90 },
  { label: 'Lógica de Programación', value: 85 },
  { label: 'Bases de Datos', value: 80 },
  { label: 'UI / UX', value: 75 },
  { label: 'Soporte y Mantenimiento de Computadoras', value: 90 },
  { label: 'Excel Avanzado y Automatización', value: 90 },
  { label: 'Redes e Infraestructura (Redes Mesh)', value: 80 },
  { label: 'Cámaras de Seguridad (CCTV / IP)', value: 75 },
  { label: 'Domótica e IoT', value: 75 },
  { label: 'Electricidad Residencial', value: 80 },
  // Área nueva que Cesar está aprendiendo (dic 2026) — sube el valor
  // conforme avance su formación.
  { label: 'Instalación y Mantenimiento de Aire Acondicionado (en formación)', value: 35 },
]

export const softSkills: SkillItem[] = [
  { label: 'Trabajo en Equipo', value: 90 },
  { label: 'Comunicación', value: 85 },
  { label: 'Solución de Problemas', value: 95 },
  { label: 'Aprendizaje Rápido y Constante', value: 90 },
  { label: 'Atención al Detalle', value: 85 },
  { label: 'Trabajo bajo Presión', value: 85 },
  { label: 'Organización y Gestión Administrativa', value: 85 },
]

export const techStack: TechItem[] = [
  { name: 'HTML5', icon: SiHtml5, colorClass: 'text-orange-500' },
  { name: 'CSS3', icon: SiCss, colorClass: 'text-blue-500' },
  { name: 'JavaScript', icon: SiJavascript, colorClass: 'text-yellow-400' },
  { name: 'TypeScript', icon: SiTypescript, colorClass: 'text-blue-400' },
  { name: 'React', icon: SiReact, colorClass: 'text-cyan-400' },
  { name: 'Next.js', icon: SiNextdotjs, colorClass: 'text-slate-100' },
  { name: 'Node.js', icon: SiNodedotjs, colorClass: 'text-green-500' },
  { name: 'Python', icon: SiPython, colorClass: 'text-yellow-300' },
  { name: 'MySQL', icon: SiMysql, colorClass: 'text-sky-400' },
  { name: 'PostgreSQL', icon: SiPostgresql, colorClass: 'text-sky-300' },
  { name: 'Prisma', icon: SiPrisma, colorClass: 'text-slate-200' },
  { name: 'Fastify', icon: SiFastify, colorClass: 'text-slate-100' },
  { name: 'Expo', icon: SiExpo, colorClass: 'text-slate-100' },
  { name: 'Git', icon: SiGit, colorClass: 'text-orange-600' },
  { name: 'TailwindCSS', icon: SiTailwindcss, colorClass: 'text-cyan-300' },
  { name: 'Vite', icon: SiVite, colorClass: 'text-violet-400' },
  { name: 'Firebase', icon: SiFirebase, colorClass: 'text-amber-400' },
  { name: 'Excel', icon: FaFileExcel, colorClass: 'text-green-600' },
  // No dedicated Power BI glyph ships in react-icons; a chart icon stands in for it.
  { name: 'Power BI', icon: FaChartBar, colorClass: 'text-yellow-500' },
  { name: 'Windows', icon: FaWindows, colorClass: 'text-sky-500' },
  { name: 'Linux', icon: SiLinux, colorClass: 'text-slate-200' },
  { name: 'Word', icon: FaFileWord, colorClass: 'text-blue-600' },
  // No dedicated Photoshop glyph ships in react-icons; a paint-brush icon stands in for it.
  { name: 'Photoshop', icon: HiOutlinePaintBrush, colorClass: 'text-blue-400' },
  { name: 'Figma', icon: SiFigma, colorClass: 'text-pink-400' },
  // No dedicated CapCut/Genially glyphs ship in react-icons; a film-reel
  // icon (video editing) and a presentation-chart icon (interactive
  // presentations) stand in for them, same pattern as Power BI/Photoshop above.
  { name: 'CapCut', icon: HiOutlineFilm, colorClass: 'text-teal-400' },
  { name: 'Genially', icon: HiOutlinePresentationChartBar, colorClass: 'text-orange-400' },
]
