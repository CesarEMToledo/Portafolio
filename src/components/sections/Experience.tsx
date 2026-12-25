import { Link } from 'react-router-dom'
import {
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
  HiOutlineDocumentCheck,
  HiOutlineChartBar,
  HiOutlineLanguage,
  HiArrowUpRight,
} from 'react-icons/hi2'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import ProgressBar from '../ui/ProgressBar'
import TechMarquee from '../ui/TechMarquee'
import Reveal from '../ui/Reveal'
import { experience, education, courses } from '../../data/experience'
import { skills, softSkills, techStack } from '../../data/skills'
import { languages } from '../../data/languages'
import { featureFlags } from '../../data/siteConfig'

/**
 * "Experiencia, Educación y Habilidades" section — merged from what
 * used to be two separate homepage sections/nav entries ("Experiencia"
 * and "Habilidades") into this one, so the navbar doesn't get crowded
 * as more sections (Herramientas, Blog...) get added. Everything
 * still comes from the same data files as before — add a job to
 * `experience`, a degree to `education`, a course to `courses`, or a
 * skill/technology to `skills`/`softSkills`/`techStack` (all in
 * `src/data/experience.ts` and `src/data/skills.ts`) and it appears
 * here automatically. "Habilidades y Tecnologías" below renders three
 * cards: `techStack` as an auto-scrolling belt (`TechMarquee`, so
 * adding more technologies never grows the section), `skills`
 * (Habilidades Técnicas) as progress bars, and `softSkills`
 * (Habilidades Blandas) as a plain bullet list, no bars/percentages —
 * same technical/soft split the CV uses. Kept as one component/id
 * ("experiencia") rather than splitting into two so `/experiencia/:id`
 * and the `/#experiencia` deep link used elsewhere keep working
 * unchanged.
 *
 * Layout: a timeline + education/courses row (as before), then a
 * second row below a divider for tech stack + skill bars (what used
 * to be the standalone "Habilidades" section) — same internal grid
 * ratios as each had on its own, just stacked in one section instead
 * of two.
 *
 * "Idiomas" — spoken languages + level as small name+level badges
 * (from `src/data/languages.ts`) — lives as its own small `Card` in
 * the education/courses column, right below "Educación" (and above
 * "Cursos & Capacitaciones"). Shown only when
 * `featureFlags.languagesSection` is on (see `src/data/siteConfig.ts`),
 * so it can be hidden without touching anything else in this section.
 *
 * Each timeline entry is wrapped in a `Card` (bordered, padded box)
 * rather than sitting as bare text next to the left guide-line. Plain
 * text naturally stops wrapping once it runs out of words, which on
 * very wide monitors left a large dead gap between the timeline and
 * the education column beside it — a bordered card fills that same
 * width with visible padding instead, which reads as intentional
 * breathing room rather than an empty hole in the layout.
 */
export default function Experience() {
  const scrollToCertificates = () => {
    document.getElementById('certificados')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="experiencia" className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading icon={HiOutlineBriefcase} eyebrow="Experiencia, Educación y Habilidades" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 xl:gap-12">
          {/* Timeline */}
          <div className="lg:col-span-3">
            <ol className="relative border-l border-white/10 space-y-6 lg:space-y-8">
              {experience.map((item, i) => (
                <Reveal key={item.id} as="li" index={i} className="relative pl-6 lg:pl-8">
                  <span
                    className={`absolute -left-[7px] top-7 lg:top-9 h-3 w-3 lg:h-3.5 lg:w-3.5 rounded-full ring-4 ring-surface ${
                      item.current ? 'bg-brand-400 shadow-glow-sm' : 'bg-brand-700'
                    }`}
                    aria-hidden
                  />
                  <Card>
                    <p className="text-xs lg:text-sm xl:text-base font-semibold uppercase tracking-wide text-brand-300">
                      {item.period}
                    </p>
                    <h3 className="mt-1 font-display text-base lg:text-xl xl:text-2xl font-semibold text-white">
                      {item.role}
                    </h3>
                    <p className="text-sm lg:text-lg text-slate-400">
                      {item.organization}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                    <ul className="mt-2 lg:mt-3 space-y-1 lg:space-y-2">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="text-sm lg:text-lg text-slate-300 flex gap-2">
                          <span className="text-brand-400" aria-hidden>
                            •
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={`/experiencia/${item.id}`}
                      className="mt-3 lg:mt-4 inline-flex items-center gap-1 text-sm lg:text-lg font-medium text-brand-300 hover:text-brand-200"
                    >
                      Ver más <HiArrowUpRight className="h-3.5 w-3.5 lg:h-5 lg:w-5" aria-hidden />
                    </Link>
                  </Card>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Education + courses */}
          <div className="lg:col-span-2 space-y-6 lg:space-y-7">
            <Reveal index={1}>
              <Card>
                <div className="flex items-center gap-2 mb-3 lg:mb-4">
                  <HiOutlineAcademicCap className="h-5 w-5 lg:h-7 lg:w-7 text-brand-300" aria-hidden />
                  <h3 className="font-display text-base lg:text-xl font-semibold text-white">
                    Educación
                  </h3>
                </div>
                {education.map((item) => (
                  <div key={item.id}>
                    <p className="text-xs lg:text-sm font-semibold uppercase tracking-wide text-brand-300">
                      {item.period}
                    </p>
                    <p className="mt-1 text-sm lg:text-lg font-medium text-white">{item.degree}</p>
                    <p className="text-sm lg:text-lg text-slate-400">{item.institution}</p>
                    {item.credential ? (
                      <p className="mt-1 text-sm lg:text-lg text-slate-300">{item.credential}</p>
                    ) : null}
                    {item.license ? (
                      <p className="text-sm lg:text-lg text-slate-300">
                        Cédula profesional {item.license.number}{' '}
                        <a
                          href={item.license.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-brand-300 hover:text-brand-200"
                        >
                          Consultar en la SEP <HiArrowUpRight className="h-3.5 w-3.5 lg:h-4 lg:w-4" aria-hidden />
                        </a>
                      </p>
                    ) : null}
                  </div>
                ))}
              </Card>
            </Reveal>

            {/* Idiomas — right below "Educación", above "Cursos &
                Capacitaciones". `id="idiomas"` on the wrapper (rather
                than `Reveal`, which doesn't forward one) gives it its
                own deep-link target ("/#idiomas"), same pattern as
                `#intereses` in `AboutMe.tsx`. */}
            {featureFlags.languagesSection && languages.length > 0 && (
              <div id="idiomas">
                <Reveal index={2}>
                  <Card>
                    <div className="flex items-center gap-2 mb-3 lg:mb-4">
                      <HiOutlineLanguage className="h-5 w-5 lg:h-7 lg:w-7 text-brand-300" aria-hidden />
                      <h3 className="font-display text-base lg:text-xl font-semibold text-white">
                        Idiomas
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-3 lg:gap-4">
                      {languages.map(({ name, level }) => (
                        <div
                          key={name}
                          className="inline-flex items-center gap-2.5 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-2.5 lg:px-5 lg:py-3"
                        >
                          <span className="text-sm lg:text-base font-medium text-white">{name}</span>
                          <Badge tone="brand">{level}</Badge>
                        </div>
                      ))}
                    </div>
                  </Card>
                </Reveal>
              </div>
            )}

            <Reveal index={3}>
              <Card>
                <h3 className="font-display text-base lg:text-xl font-semibold text-white mb-3 lg:mb-4">
                  Cursos &amp; Capacitaciones
                </h3>
                <ul className="space-y-2 lg:space-y-2.5 mb-4 lg:mb-6">
                  {courses.map((course) => (
                    <li key={course.id} className="text-sm lg:text-lg text-slate-300 flex gap-2">
                      <span className="text-brand-400" aria-hidden>
                        •
                      </span>
                      {course.title}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={scrollToCertificates}
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-4 py-2 lg:px-6 lg:py-3 text-sm lg:text-lg font-semibold text-white transition-all hover:opacity-90 hover:shadow-glow-sm"
                >
                  Ver Certificados <HiOutlineDocumentCheck className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden />
                </button>
              </Card>
            </Reveal>
          </div>
        </div>

        {/* Habilidades y Tecnologías — previously its own "Habilidades"
            section/nav entry, now folded in here under a divider. */}
        <div className="mt-12 lg:mt-16 xl:mt-20 pt-12 lg:pt-16 xl:pt-20 border-t border-white/5">
          <Reveal>
            <h3 className="font-display text-lg lg:text-xl xl:text-2xl font-semibold text-white mb-6 lg:mb-8 flex items-center gap-2">
              <HiOutlineChartBar className="h-5 w-5 lg:h-6 lg:w-6 text-brand-300" aria-hidden /> Habilidades y
              Tecnologías
            </h3>
          </Reveal>

          <div className="space-y-6 lg:space-y-8">
            <Reveal>
              <Card>
                <h4 className="font-display text-base lg:text-lg font-semibold text-white mb-4 lg:mb-5">
                  Tecnologías que uso
                </h4>
                <TechMarquee items={techStack} />
              </Card>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <Reveal index={1}>
                <Card>
                  <h4 className="font-display text-base lg:text-lg font-semibold text-white mb-4 lg:mb-5">
                    Habilidades Técnicas
                  </h4>
                  <div className="space-y-4 lg:space-y-5">
                    {skills.map((skill) => (
                      <ProgressBar key={skill.label} label={skill.label} value={skill.value} />
                    ))}
                  </div>
                </Card>
              </Reveal>

              <Reveal index={2}>
                <Card>
                  <h4 className="font-display text-base lg:text-lg font-semibold text-white mb-4 lg:mb-5">
                    Habilidades Blandas
                  </h4>
                  <ul className="space-y-2 lg:space-y-2.5">
                    {softSkills.map((skill) => (
                      <li key={skill.label} className="text-sm lg:text-lg text-slate-300 flex gap-2">
                        <span className="text-brand-400" aria-hidden>
                          •
                        </span>
                        {skill.label}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
