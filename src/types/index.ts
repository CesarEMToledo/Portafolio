/**
 * Shared content types for the portfolio.
 *
 * Every section of the site renders from a typed array/object living in
 * `src/data/*.ts`. Adding new content (a project, a certificate, a job,
 * a hobby...) never requires touching a component — you only add an
 * object that satisfies one of the interfaces below to the matching
 * data file. See the project README for step-by-step examples.
 */

import type { IconType } from 'react-icons'

/** A single navigation link rendered in the navbar. */
export interface NavLink {
  /** Text shown in the menu, e.g. "Proyectos". */
  label: string
  /** Element id (without '#') the link scrolls to, e.g. "proyectos". */
  href: string
}

/** A social/contact icon link shown in the hero and footer. */
export interface SocialLink {
  label: string
  href: string
  icon: IconType
  /**
   * Set to `false` to keep this entry defined but hidden everywhere
   * (Hero + Footer) — the "activador" for a network you don't have
   * yet or don't want to show right now, without deleting the entry.
   * Omit (or `true`) to show it normally. See `socialLinks` in
   * `src/data/profile.ts`.
   */
  enabled?: boolean
}

/** One highlight number in the hero stats bar (e.g. "3+ Años de experiencia"). */
export interface Stat {
  icon: IconType
  value: string
  label: string
}

/** One bullet in the "Lo que me distingue" checklist. */
export interface Distinctive {
  label: string
}

/** One card in "Servicios que ofrezco". */
export interface Service {
  icon: IconType
  title: string
  description: string
}

/**
 * One project category, used to build the filter tabs on `/proyectos`
 * (and, if disabled, to pull a whole category out of the site — see
 * `enabled` below). Defined in `src/data/projectCategories.ts`, the
 * same "id + label" pattern as `ToolCategory`/`CertificateCategory`.
 */
export interface ProjectCategory {
  id: string
  label: string
  /**
   * Set to `false` to hide this category everywhere — its tab on
   * `/proyectos` and every project tagged with it, on both the
   * homepage teaser and the full listing. Meant for a category you've
   * done work in before (so it's worth keeping defined) but don't
   * currently have an active project to show, e.g. "no project in
   * this category for months, but there will be again eventually" —
   * flip it back to `true` once you add one. See
   * `isProjectCategoryEnabled` in `src/data/projectCategories.ts`.
   */
  enabled: boolean
}

/**
 * One block of a project's detail-page write-up, rendered in order —
 * either a paragraph or an inline photo. Lets a screenshot sit right
 * next to the part of the story it illustrates (e.g. "then I built
 * the admin panel:" followed immediately by a screenshot of it)
 * instead of every image being shoved into the separate `gallery`
 * carousel further down the page. Add as many of each as the write-up
 * needs, in whatever order tells the story — omit `content` entirely
 * to fall back to a single `longDescription`/`description` paragraph.
 */
export type ProjectContentBlock =
  | { type: 'paragraph'; text: string }
  | {
      type: 'image'
      /** Path under /public, or an https URL. */
      image: string
      alt: string
      caption?: string
    }

/** One downloadable/linked document on a project's detail page (a PDF report, manual, spec sheet...). */
export interface ProjectDocument {
  /** Button text, e.g. "Manual de usuario (PDF)", "Documento técnico". */
  label: string
  /** Path under /public, or an https URL. */
  url: string
}

/** One project card in "Proyectos Destacados". */
export interface Project {
  id: string
  title: string
  description: string
  /** Must match a `ProjectCategory.id` in `src/data/projectCategories.ts`. */
  categoryId: string
  /** Technology tags rendered as small pills under the description. */
  tags: string[]
  /** Path under /public, or an https URL, for the project thumbnail. */
  image: string
  /**
   * Longer write-up shown on the project's detail page
   * (`/proyectos/:id`). Used as a fallback, rendered as a single
   * paragraph, whenever `content` is omitted — prefer `content` for
   * new projects since it also supports inline images.
   */
  longDescription?: string
  /**
   * Rich write-up (paragraphs + inline images) for the detail page.
   * Takes over from `longDescription` when present — see
   * `ProjectContentBlock`.
   */
  content?: ProjectContentBlock[]
  /** Bullet list of the problem, role, or key features — shown on the detail page. */
  highlights?: string[]
  /**
   * Optional documents (a PDF report, user manual, spec sheet...)
   * shown as buttons on the detail page. Omit entirely if there's
   * nothing to attach.
   */
  documents?: ProjectDocument[]
  /**
   * Optional live demo / repo links. `liveUrl` is what shows the "Ver
   * sitio en vivo" button — set it once a web project is actually
   * online, and omit/remove it if it later goes offline. Omit
   * `repoUrl` if there's no public repo (e.g. client work).
   */
  liveUrl?: string
  repoUrl?: string
  /**
   * Optional demo video. Use a full YouTube/Vimeo embed URL
   * (e.g. `https://www.youtube.com/embed/VIDEO_ID`) so it can be
   * dropped directly into an <iframe>.
   */
  videoUrl?: string
  /**
   * Optional photo gallery shown as a carousel on the detail page
   * (`/proyectos/:id`). Each item is a screenshot/photo with a short
   * caption. Omit entirely if you don't have gallery images yet.
   */
  gallery?: ProjectGalleryItem[]
  /**
   * Optional link to the work experience this project was done under
   * — must match an `ExperienceItem.id` in `src/data/experience.ts`.
   * When set, the project's detail page shows a "Parte de esta
   * experiencia" link to that role, AND that role's own detail page
   * (`/experiencia/:id`) lists this project under "Proyectos
   * relacionados". Omit for personal projects with no linked job.
   */
  experienceId?: string
  /**
   * Optional stage label shown as a highlighted pill on the card and
   * the detail page — e.g. 'En concepto', 'En desarrollo', 'En
   * producción'. Omit for finished projects.
   */
  status?: string
  featured?: boolean
  /** Nombre corto para el CV. Si falta, usa `title` sin el paréntesis final. */
  cvTitle?: string
  /** Orden en el CV (1, 2, 3...). Si falta, el proyecto no sale en el CV. */
  cvOrder?: number
  /** Descripción de una o dos líneas para el CV. Si falta, usa `description`. */
  cvSummary?: string
  /** Tecnologías que se muestran en el CV. Si falta, usa las primeras 3 `tags`. */
  cvTech?: string[]
}

/** One slide in a project's photo carousel. */
export interface ProjectGalleryItem {
  /** Path under /public, or an https URL. */
  image: string
  /** Short caption shown under the image, e.g. "Panel principal". */
  caption?: string
}

/** One icon in "Tecnologías que uso". */
export interface TechItem {
  name: string
  icon: IconType
  /** Tailwind text-color class applied to the icon, matching the brand it represents. */
  colorClass?: string
}

/** One progress bar in "Habilidades". */
export interface SkillItem {
  label: string
  /** 0-100 */
  value: number
}

/** One entry in the work-experience timeline. */
export interface ExperienceItem {
  id: string
  period: string
  role: string
  organization: string
  location?: string
  /** Short bullets shown directly on the timeline (keep these brief). */
  bullets: string[]
  /** Puntos para el CV (más completos que `bullets`). Si faltan, el CV usa `bullets`. */
  cvBullets?: string[]
  /** Marks the current/most-recent role, shown with an accent dot. */
  current?: boolean

  /**
   * Everything below is optional and only shown on this role's detail
   * page (`/experiencia/:id`), reached via a "Ver más" link on the
   * timeline. Leave any of these out and that section just won't
   * render on the detail page.
   */
  /** Longer narrative paragraph(s) about the role. */
  summary?: string
  /** Concrete wins — things you shipped, improved, or measurably changed. */
  achievements?: string[]
  /** A more granular breakdown of day-to-day responsibilities. */
  taskDetails?: string[]
  /** Anything worth calling out: recognitions, tools introduced, etc. */
  highlights?: string[]
  /** Proposals/initiatives you put forward, whether or not adopted. */
  proposals?: string[]
}

/** Formal education entry. */
export interface EducationItem {
  id: string
  period: string
  degree: string
  institution: string
  /** Titulación, p. ej. 'Titulado (2021)'. Sale en Perfil, Educación y CV. */
  credential?: string
  /**
   * Cédula profesional: solo el número y la consulta pública de la SEP.
   * No subas al sitio la cédula ni el título escaneados (llevan CURP, foto y firma).
   */
  license?: { number: string; verifyUrl: string }
}

/** Short course / capacitación, listed under education. */
export interface CourseItem {
  id: string
  title: string
}

/** Certificate category used to build the filter tabs. */
export interface CertificateCategory {
  id: string
  label: string
}

/** One certificate card. `categoryId` must match a CertificateCategory id. */
export interface Certificate {
  id: string
  /** true = aparece en la sección "Certificaciones" del CV. */
  inCv?: boolean
  title: string
  /** The platform/company that issued the certificate, e.g. "Udemy". */
  issuer: string
  /**
   * Optional: the specific person or company that actually taught the
   * course, when that's different from `issuer` (e.g. issuer "Udemy",
   * instructor "Juan Pérez" or a company running the course on it).
   */
  instructor?: string
  categoryId: string
  /**
   * Where the certificate file lives. Prefer a Google Drive share link
   * (Drive → right-click the file → "Compartir" → "Cualquier persona
   * con el enlace" → copy link) — with that, the card automatically
   * shows a thumbnail and an in-page preview using Drive's own viewer
   * (see `src/lib/googleDrive.ts`). A path under /public or any other
   * https URL also works, just without the automatic preview.
   */
  fileUrl?: string
  /**
   * Optional image of the certificate (path under /public). When set it
   * is used for the card thumbnail and the "Vista previa" modal, so a
   * locally stored PDF gets a preview too, not only Drive links.
   */
  image?: string
  /** Optional completion date as shown on the card, e.g. "Sep 2022". */
  date?: string
  /** Optional course length in hours. */
  hours?: number
}

/** One interest/hobby entry (used by both "Intereses" and "Hobbies"). */
export interface InterestItem {
  icon: IconType
  title: string
  description: string
}

/** One quick fact chip in the "Sobre mí" narrative section (e.g. "Edad" → "24 años"). */
export interface AboutFact {
  icon: IconType
  label: string
  value: string
}

/**
 * One language spoken, shown in the "Idiomas" subsection of
 * "Experiencia, Educación y Habilidades" (toggleable via
 * `featureFlags.languagesSection`, see `src/data/siteConfig.ts`).
 * `level` is a free-form string rather than a fixed union so it can
 * hold either a CEFR level ("B2", "C1"...) or a non-CEFR label like
 * "Nativo" — write it exactly as it should appear on the badge.
 */
export interface Language {
  /** e.g. "Español", "Inglés". */
  name: string
  /** e.g. "Nativo", "B2", "C1". */
  level: string
}

/**
 * Content for the "Sobre mí" narrative section: a short bio in your
 * own words plus a handful of quick facts (age, mindset, etc.).
 * Kept separate from `Profile` because it's free-form personal
 * copy rather than structural site data.
 */
export interface AboutMeContent {
  /** One or more paragraphs, rendered in order. */
  paragraphs: string[]
  facts: AboutFact[]
}

/**
 * One client review, shown in the "Testimonios" carousel and,
 * optionally, at the bottom of a specific project's detail page.
 */
export interface Testimonial {
  id: string
  name: string
  role: string
  quote: string
  /** Freeform label for the kind of project the review refers to, e.g. "Web App". */
  tag: string
  /**
   * Must match a `Project.id` in `src/data/projects.ts` for this review
   * to also appear on that project's detail page. Omit for a general
   * review that only shows in the homepage carousel.
   */
  projectId?: string
  /** 1-5 star rating, optional. */
  rating?: number
}

/** Tool category used to build the filter tabs in "Herramientas". */
export interface ToolCategory {
  id: string
  label: string
}

/** One tool card in "Herramientas" — a hyperlink out to the tool's site. */
export interface Tool {
  id: string
  name: string
  /** What the tool is used for / why it's in the toolkit. */
  description: string
  url: string
  categoryId: string
}

/** One "where to buy" button on a blog post's detail page — see `BlogPost.purchaseLinks`. */
export interface PurchaseLink {
  /** Button text, e.g. "Comprar en Amazon", "Ver en Mercado Libre". */
  label: string
  url: string
}

/**
 * One image dropped inside a blog post's body text — see
 * `BlogPost.inlineImages`. Breaks up long stretches of pure text with
 * a visual related to what that part of the article is talking about
 * (a stat callout, a diagram, an icon row...), the same way a real
 * article alternates text and figures instead of running as one wall
 * of paragraphs.
 */
export interface BlogInlineImage {
  /**
   * 0-based index into `content` — the image renders right after that
   * paragraph. E.g. `0` places it between the 1st and 2nd paragraphs.
   */
  afterParagraph: number
  /** Path under /public, or an https URL. */
  src: string
  /** Optional short caption shown under the image. */
  caption?: string
}

/**
 * One blog post. Its card links to an in-site detail page
 * (`/blog/:id`, `BlogDetailPage.tsx`) that renders `content` in full —
 * the same "card teases, detail page tells the whole story" pattern as
 * `Project`/`ProjectDetailPage`.
 */
export interface BlogPost {
  id: string
  title: string
  /** Short summary shown on the card. */
  excerpt: string
  /**
   * Full article body, one paragraph per entry, rendered on the
   * detail page. Falls back to just `excerpt` as a single paragraph
   * if omitted.
   */
  content?: string[]
  /**
   * Optional link to where this post is also published (your own
   * blog, Dev.to, Medium, LinkedIn...). Shown as a secondary "Ver
   * publicación original" button on the detail page — omit it if this
   * post only lives here.
   */
  url?: string
  /**
   * Cover image shown at the top of the card and on the detail page.
   * Path under /public, or an https URL. Falls back to a generic
   * article icon tile if omitted or if the image fails to load.
   */
  image?: string
  /**
   * Extra images dropped inside the article body on the detail page,
   * to break up long stretches of pure text — see `BlogInlineImage`.
   * Purely optional and additive to `content`; omit for a post that
   * doesn't need them.
   */
  inlineImages?: BlogInlineImage[]
  /** Freeform, e.g. "Ene 2026" — kept as a string so it doesn't need a real Date. */
  date?: string
  /** Short topic label, e.g. "React", "Carrera" — also used to build the category filter on `/blog`. */
  tag?: string
  /**
   * Optional demo/review video embedded on the detail page. Use a
   * full YouTube/Vimeo embed URL (e.g.
   * `https://www.youtube.com/embed/VIDEO_ID`), same format as
   * `Project.videoUrl`.
   */
  videoUrl?: string
  /**
   * Optional "where to buy" buttons, for posts that review or promote
   * a product for sale (e.g. a build log, a gear review). Each entry
   * becomes its own button on the detail page — omit entirely for a
   * post that isn't selling anything.
   */
  purchaseLinks?: PurchaseLink[]
}

/** Core personal/profile info used across Hero, Contact and Footer. */
export interface Profile {
  firstName: string
  lastName: string
  brandInitials: string
  title: string
  tagline: string
  quote: string
  location: string
  email: string
  /** Teléfono que aparece en el CV (no se muestra en el sitio). */
  phone?: string
  /**
   * Presentación personal: quién eres, no lo que hiciste. Se muestra
   * como primer párrafo de "Sobre mí" y como "Perfil" en el CV.
   */
  summary: string
  /**
   * Dirección pública del portafolio (ej. https://midominio.com). La
   * usa el QR del CV; si está vacía se usa la dirección desde la que
   * se abre la página /cv.
   */
  siteUrl?: string
  cvUrl: string
  avatarAlt: string
}
