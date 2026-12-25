import { Link } from 'react-router-dom'
import {
  HiArrowUpRight,
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineIdentification,
  HiOutlineLanguage,
  HiOutlineMapPin,
} from 'react-icons/hi2'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Reveal from '../ui/Reveal'
import { profileAreas } from '../../data/quickProfile'
import { education, experience } from '../../data/experience'
import { languages } from '../../data/languages'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'

/**
 * "Perfil" — what a recruiter looks for in the first seconds: current
 * job, degree, languages, location, and the areas to hire for with a
 * direct link to the projects that back each one. Areas are edited in
 * `src/data/quickProfile.ts`; everything else comes from the data file
 * that already owns it.
 */
export default function QuickProfile() {
  const job = experience.find((item) => item.current) ?? experience[0]
  const degree = education[0]

  const facts = [
    { icon: HiOutlineBriefcase, label: 'Puesto actual', value: job.role, detail: `${job.organization} · ${job.period}` },
    { icon: HiOutlineAcademicCap, label: 'Formación', value: degree.degree, detail: degree.institution, note: [degree.credential, degree.license && `Cédula profesional ${degree.license.number}`].filter(Boolean).join(' · ') },
    {
      icon: HiOutlineLanguage,
      label: 'Idiomas',
      value: languages.map(({ name, level }) => `${name} (${level})`).join(', '),
    },
    { icon: HiOutlineMapPin, label: 'Ubicación', value: profile.location },
  ]

  return (
    <section id="perfil" className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading icon={HiOutlineIdentification} eyebrow="Perfil" title="Lo principal, en un vistazo" />
        </Reveal>

        <Reveal>
          <dl className="surface-card grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-7 p-5 sm:p-6 lg:p-7">
            {facts.map(({ icon: Icon, label, value, detail, note }) => (
              <div key={label} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 lg:h-6 lg:w-6 flex-shrink-0 text-brand-300" aria-hidden />
                <div>
                  <dt className="text-xs lg:text-sm text-slate-400">{label}</dt>
                  <dd className="mt-0.5 text-sm lg:text-base font-medium text-white">{value}</dd>
                  {detail ? <dd className="text-sm text-slate-400">{detail}</dd> : null}
                  {note ? <dd className="mt-0.5 text-sm text-slate-300">{note}</dd> : null}
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
          {profileAreas.map(({ icon: Icon, title, description, skills, projectIds }, i) => (
            <Reveal key={title} index={i}>
              <Card className="h-full flex flex-col">
                <h3 className="flex items-center gap-2.5 font-display text-lg lg:text-xl font-semibold text-white">
                  <Icon className="h-6 w-6 flex-shrink-0 text-brand-300" aria-hidden /> {title}
                </h3>
                <p className="mt-2 text-sm lg:text-base text-slate-300">{description}</p>
                <div className="mt-4 mb-5 flex flex-wrap gap-1.5 lg:gap-2">
                  {skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
                <ul className="mt-auto space-y-2 border-t border-white/5 pt-4">
                  {projects
                    .filter((project) => projectIds.includes(project.id))
                    .map((project) => (
                      <li key={project.id}>
                        <Link
                          to={`/proyectos/${project.id}`}
                          className="inline-flex items-start gap-1.5 text-sm lg:text-base font-medium text-brand-300 hover:text-brand-200"
                        >
                          {project.title.split(/ — |: /)[0]}
                          <HiArrowUpRight className="mt-1 h-3.5 w-3.5 flex-shrink-0" aria-hidden />
                        </Link>
                      </li>
                    ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
