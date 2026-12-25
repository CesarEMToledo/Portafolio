import { HiArrowUpRight, HiOutlineArrowDownTray, HiOutlineCubeTransparent, HiOutlineEnvelope } from 'react-icons/hi2'
import { motion } from 'framer-motion'
import Container from '../ui/Container'
import HeroIllustration from './HeroIllustration'
import Typewriter from '../ui/Typewriter'
import EmailMenu from '../ui/EmailMenu'
import { profile, socialLinks } from '../../data/profile'

/** Simple top-to-bottom stagger for the hero copy block on first load. */
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
}

/**
 * Landing/intro section. Pulls copy from `src/data/profile.ts` — update
 * name, title, tagline, quote, CV link and social links there.
 *
 * Layout: the hero artwork (`HeroIllustration`) is a full-bleed banner
 * above the copy on mobile/tablet, and a full-bleed background image
 * behind the copy on desktop (`lg:absolute lg:inset-0`) — matching the
 * reference design, where the illustration fills almost the entire
 * top of the page and fades into the background rather than sitting
 * in a bordered card. The gradient overlays that make the text
 * readable live alongside the `<img>` in `HeroIllustration.tsx`.
 */
export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="inicio" className="relative overflow-hidden lg:min-h-[560px] xl:min-h-[640px]">
      <HeroIllustration />

      <Container className="relative z-10 pt-6 sm:pt-8 lg:py-16 pb-16 lg:min-h-[560px] xl:min-h-[640px] flex flex-col justify-center">
        <motion.div className="max-w-xl" initial="hidden" animate="visible" variants={container}>
          <motion.p variants={item} className="eyebrow lg:text-base">
            ¡Hola! Soy
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-3 font-display text-4xl sm:text-5xl font-extrabold leading-tight text-white"
          >
            <Typewriter
              startDelay={550}
              segments={[
                { text: profile.firstName },
                { text: profile.lastName, className: 'text-gradient' },
              ]}
            />
          </motion.h1>

          <motion.span
            variants={item}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-brand-500/30 bg-brand-500/10 px-3 py-1.5 lg:px-4 lg:py-2 text-sm lg:text-base font-medium text-brand-200"
          >
            {profile.title} <span aria-hidden>{'</>'}</span>
          </motion.span>

          <motion.p variants={item} className="mt-5 max-w-xl text-slate-300 lg:text-lg leading-relaxed">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap gap-3 lg:gap-4">
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 lg:px-6 lg:py-3.5 text-sm lg:text-base font-semibold text-white shadow-glow transition-all hover:opacity-90 hover:-translate-y-0.5"
            >
              Ver Proyectos <HiArrowUpRight className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden />
            </button>
            <a
              href={profile.cvUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 lg:px-6 lg:py-3.5 text-sm lg:text-base font-semibold text-slate-100 transition-all hover:bg-white/10 hover:-translate-y-0.5"
            >
              Descargar CV (PDF) <HiOutlineArrowDownTray className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden />
            </a>
            <EmailMenu
              email={profile.email}
              direction="up"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 lg:px-6 lg:py-3.5 text-sm lg:text-base font-semibold text-slate-100 transition-all hover:bg-white/10 hover:-translate-y-0.5"
            >
              Contactarme <HiOutlineEnvelope className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden />
            </EmailMenu>
          </motion.div>

          <motion.div variants={item} className="mt-7 flex items-center gap-5 lg:gap-6">
            {socialLinks.map(({ label, href, icon: Icon }) =>
              href.startsWith('mailto:') ? (
                <EmailMenu
                  key={label}
                  email={href.replace('mailto:', '')}
                  label={label}
                  direction="up"
                  className="inline-flex h-9 w-9 lg:h-10 lg:w-10 items-center justify-center text-slate-100 transition-all hover:text-brand-300 hover:-translate-y-0.5"
                >
                  <Icon className="h-7 w-7 lg:h-8 lg:w-8" aria-hidden />
                </EmailMenu>
              ) : (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 lg:h-10 lg:w-10 items-center justify-center text-slate-100 transition-all hover:text-brand-300 hover:-translate-y-0.5"
                >
                  <Icon className="h-7 w-7 lg:h-8 lg:w-8" aria-hidden />
                </a>
              ),
            )}
          </motion.div>
        </motion.div>
      </Container>

      {/* Quote card: positioned against the section itself (not the
          padded Container) so on desktop it can sit close to the true
          viewport edge, matching the reference. On mobile/tablet it's a
          normal-flow block after the copy, indented to match the
          Container gutters. */}
      <motion.blockquote
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
        className="surface-card relative z-10 mx-4 sm:mx-6 mt-6 mb-10 flex items-center gap-4 px-5 py-4 lg:px-6 lg:py-5 max-w-md lg:max-w-lg lg:absolute lg:inset-auto lg:bottom-8 lg:right-6 xl:right-10 lg:mx-0 lg:mt-0 lg:mb-0"
      >
        <p className="text-sm lg:text-base italic text-slate-300">&ldquo;{profile.quote}&rdquo;</p>
        <HiOutlineCubeTransparent
          className="h-9 w-9 lg:h-10 lg:w-10 flex-shrink-0 text-brand-400 animate-float-sm"
          aria-hidden
        />
      </motion.blockquote>
    </section>
  )
}
