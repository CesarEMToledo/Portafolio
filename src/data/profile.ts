/**
 * Core personal information, shown in the Hero, Contact and Footer
 * sections. Edit these values to update your name, tagline, contact
 * email, etc. across the entire site in one place.
 */
import type { Profile, SocialLink, Stat } from '../types'
import { projects } from './projects'
import { certificates } from './certificates'
import { FaGithub, FaLinkedin, FaTiktok, FaYoutube } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import { HiOutlineSparkles, HiOutlineRocketLaunch, HiOutlineHeart, HiOutlineAcademicCap } from 'react-icons/hi2'

export const profile: Profile = {
  firstName: 'CÉSAR EMMANUEL',
  lastName: 'MEDINA TOLEDO',
  brandInitials: 'CEMT.',
  title: 'Ingeniero en Sistemas Computacionales',
  tagline:
    'Desarrollador web, técnico en mantenimiento y soporte de equipos de cómputo. Apasionado por la tecnología, los videojuegos, el anime y la innovación.',
  quote: 'La tecnología no es solo código, es resolver problemas y mejorar vidas.',
  location: 'Ciudad Valles, San Luis Potosí, México',
  email: 'toledoemcesar@gmail.com',
  phone: '481 145 4356',
  summary:
    'Soy una persona curiosa: desde siempre me ha gustado entender cómo funcionan las cosas, ya sea un circuito eléctrico, un proceso administrativo o una línea de código. Me considero responsable, ordenado y paciente para explicar las cosas a quien no es del área. Cuando veo una tarea que se repite o que se puede hacer mejor, busco la forma de mejorarla, aunque eso implique aprender algo nuevo; "nunca se deja de aprender" es la idea con la que trato de trabajar. Me adapto con facilidad, trabajo bien en equipo y no me da miedo ensuciarme las manos, igual frente a una computadora que en una instalación. Busco un trabajo estable donde pueda aportar, seguir creciendo y hacer cosas que de verdad le sirvan a alguien.',
  // ⏳ Pon aquí la dirección pública del portafolio cuando esté publicada
  // (ej. 'https://cesarmedina.dev'). Es la que usa el QR del CV.
  siteUrl: 'https://portafoliowebcemt.netlify.app',
  cvUrl: '/cv/CV-Cesar-Medina-Toledo.pdf',
  avatarAlt: 'Ilustración de César frente a su escritorio gamer con monitores encendidos',
}

/**
 * Social / contact icons shown next to the hero intro and in the
 * footer. Every entry has an `enabled` flag — it's the "activador"
 * for each network: set to `false` (or just leave it, TikTok/YouTube
 * below already default to `false`) to keep the entry defined but
 * hidden everywhere, for a network you don't have an account on yet.
 * `allSocialLinks` is the full list (including disabled ones);
 * `socialLinks`, exported below and used by `Hero.tsx`/`Footer.tsx`,
 * is that list already filtered down to only the enabled ones — so
 * flipping a flag here is the only change needed to show/hide a
 * button, no edits needed in the components themselves.
 */
const allSocialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/CesarEMToledo', icon: FaGithub, enabled: true },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/c%C3%A9sar-emmanuel-medina-toledo-a99622379/',
    icon: FaLinkedin,
    enabled: true,
  },
  { label: 'Email', href: 'mailto:toledoemcesar@gmail.com', icon: HiOutlineMail, enabled: true },
  // Apagados por defecto: no tenemos tu usuario real de TikTok/YouTube
  // todavía. En cuanto tengas cuenta, pon el link real en `href` y
  // cambia `enabled` a `true` para que el botón aparezca en el sitio.
  { label: 'TikTok', href: 'https://www.tiktok.com/@TU_USUARIO', icon: FaTiktok, enabled: false },
  { label: 'YouTube', href: 'https://www.youtube.com/@TU_CANAL', icon: FaYoutube, enabled: false },
]

export const socialLinks: SocialLink[] = allSocialLinks.filter((link) => link.enabled !== false)

/**
 * Highlight numbers shown in the stats strip under the hero
 * ("3+ Años de experiencia", etc.). Add/remove objects to change them.
 */
export const stats: Stat[] = [
  { icon: HiOutlineRocketLaunch, value: '3+', label: 'Años de Experiencia' },
  { icon: HiOutlineSparkles, value: String(projects.length), label: 'Proyectos en el Portafolio' },
  { icon: HiOutlineHeart, value: '3', label: 'Proyectos en Uso Real' },
  { icon: HiOutlineAcademicCap, value: String(certificates.length), label: 'Certificados' },
]
