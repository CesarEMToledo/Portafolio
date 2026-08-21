import { HiOutlineUser, HiCheckCircle, HiOutlineHeart } from 'react-icons/hi2'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import { aboutMe } from '../../data/aboutMe'
import { distinctives } from '../../data/distinctives'
import { interests, hobbies } from '../../data/interests'

/**
 * "Sobre mí" — the one, unified personal section. It used to be split
 * across three separate sections stacked on the page (a narrative bio,
 * then a standalone "Un vistazo rápido" section, then "Intereses y
 * Hobbies" further down) — that read as disjointed, so everything
 * personal now lives here, one after another with no section break in
 * between:
 *
 *   1. Portrait + bio paragraphs + quick facts (age, origin...)
 *   2. "Lo que me distingue" — folded in from the old "Un vistazo
 *      rápido" section; its stats-counter strip was dropped along
 *      with that section's own heading, since only this checklist was
 *      asked to carry over.
 *   3. "Intereses y Hobbies" — folded in from its old standalone
 *      section further down the page.
 *
 * (The "Idiomas" subsection lives in `Experience.tsx` instead, right
 * below "Habilidades y Tecnologías" — see the doc comment there.)
 *
 * Content comes from `src/data/aboutMe.ts`, `src/data/distinctives.ts`
 * and `src/data/interests.ts` — edit those files, not this component.
 *
 * Layout: a mood shot of the workspace (same image used in
 * "Experiencia") sits on the LEFT of the bio, with the heading, bio
 * paragraphs and facts grid on the right — a mirror of the Hero
 * section's image-right / copy-left arrangement, using the same fade
 * technique (`.aboutme-fade-x`, see index.css) so the portrait blends
 * into the page background right before the text starts instead of a
 * hard edge. On mobile/tablet the image becomes a full-width banner
 * above the text (fading at the bottom via the shared `.hero-fade-y`
 * class) since there's no room for a side-by-side layout there. The
 * distinguishing-traits card and the interests/hobbies grid below both
 * span the section's full width, same as every other bordered `Card`
 * on the site.
 */
export default function AboutMe() {
  return (
    <section id="sobre-mi" className="py-16 lg:py-20 xl:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10 xl:gap-12 lg:items-stretch">
          <div className="hidden sm:block lg:col-span-2">
            <Reveal className="relative h-56 sm:h-72 lg:h-full min-h-[280px] lg:min-h-[440px] rounded-2xl overflow-hidden">
              <img
                src="/images/experience-workspace.jpg"
                alt="Escritorio nocturno con vista a la ciudad, ambientado en neón violeta"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 hero-fade-y lg:hidden" />
              <div className="hidden lg:block absolute inset-0 aboutme-fade-x" />
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <Reveal>
              <SectionHeading icon={HiOutlineUser} eyebrow="Sobre mí" title="Un poco más de mí" />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-4 lg:space-y-5 max-w-3xl">
                {aboutMe.paragraphs.map((paragraph, i) => (
                  <p key={i} className="text-slate-300 lg:text-lg xl:text-xl leading-relaxed text-left">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <div className="mt-8 lg:mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
              {aboutMe.facts.map(({ icon: Icon, label, value }, i) => (
                <Reveal key={label} index={i}>
                  <div className="surface-card p-4 lg:p-5 text-center h-full transition-all duration-300 hover:border-brand-500/40 hover:-translate-y-1">
                    <Icon className="mx-auto h-5 w-5 lg:h-6 lg:w-6 text-brand-300" aria-hidden />
                    <p className="mt-2 text-[11px] lg:text-xs uppercase tracking-wide text-slate-500">
                      {label}
                    </p>
                    <p className="mt-1 text-sm lg:text-base font-medium text-white">{value}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* "Lo que me distingue" */}
        <Reveal className="mt-10 lg:mt-12">
          <Card>
            <h3 className="font-display text-lg lg:text-xl font-semibold text-white mb-4 lg:mb-5">
              Lo que me distingue
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 lg:gap-y-4">
              {distinctives.map(({ label }) => (
                <li key={label} className="flex items-center gap-2 text-sm lg:text-base text-slate-300">
                  <HiCheckCircle className="h-5 w-5 lg:h-6 lg:w-6 flex-shrink-0 text-brand-400" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>

        {/* Intereses y Hobbies. `id` sits on this inner block (rather
            than the outer <section>, which already owns "sobre-mi")
            so a "/#intereses" deep link still scrolls to the right spot. */}
        <div id="intereses" className="mt-10 lg:mt-12">
          <Reveal>
            <h3 className="font-display text-lg lg:text-xl font-semibold text-white mb-4 lg:mb-5 flex items-center gap-2">
              <HiOutlineHeart className="h-5 w-5 lg:h-6 lg:w-6 text-brand-300" aria-hidden />
              Intereses y Hobbies
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <Reveal>
              <Card className="h-full">
                <h4 className="font-display text-base lg:text-lg font-semibold text-white mb-4 lg:mb-5">
                  Intereses
                </h4>
                <div className="grid grid-cols-2 gap-4 lg:gap-5">
                  {interests.map(({ icon: Icon, title, description }) => (
                    <div key={title} className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 lg:h-11 lg:w-11 flex-shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                        <Icon className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden />
                      </span>
                      <div>
                        <p className="text-sm lg:text-base font-medium text-white">{title}</p>
                        <p className="text-xs lg:text-sm text-slate-400">{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </Reveal>

            <Reveal index={1}>
              <Card className="h-full">
                <h4 className="font-display text-base lg:text-lg font-semibold text-white mb-4 lg:mb-5">
                  Hobbies
                </h4>
                <div className="grid grid-cols-2 gap-4 lg:gap-5">
                  {hobbies.map(({ icon: Icon, title, description }) => (
                    <div key={title} className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 lg:h-11 lg:w-11 flex-shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                        <Icon className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden />
                      </span>
                      <div>
                        <p className="text-sm lg:text-base font-medium text-white">{title}</p>
                        <p className="text-xs lg:text-sm text-slate-400">{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
