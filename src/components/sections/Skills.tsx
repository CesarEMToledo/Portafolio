import { HiOutlineChartBar } from 'react-icons/hi2'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import Reveal from '../ui/Reveal'
import { skills, techStack } from '../../data/skills'

/**
 * "Habilidades y Tecnologías" section: tech-stack icon grid + skill
 * progress bars. Both come from `src/data/skills.ts` — add a
 * technology or a skill bar there and it appears here automatically.
 */
export default function Skills() {
  return (
    <section id="habilidades" className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading icon={HiOutlineChartBar} eyebrow="Habilidades y Tecnologías" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          <Reveal className="lg:col-span-3">
            <Card>
              <h3 className="font-display text-base lg:text-lg font-semibold text-white mb-4 lg:mb-5">
                Tecnologías que uso
              </h3>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-4 lg:gap-5">
                {techStack.map(({ name, icon: Icon, colorClass }) => (
                  <div
                    key={name}
                    title={name}
                    className="flex flex-col items-center gap-1.5 lg:gap-2 rounded-xl border border-white/5 bg-white/[0.03] py-3 lg:py-4 transition-all duration-300 hover:border-brand-500/30 hover:-translate-y-0.5 hover:bg-white/[0.05]"
                  >
                    <Icon className={`h-6 w-6 lg:h-8 lg:w-8 ${colorClass ?? 'text-slate-200'}`} aria-hidden />
                    <span className="text-[11px] lg:text-xs text-slate-400 text-center leading-tight px-1">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal index={1} className="lg:col-span-2">
            <Card>
              <h3 className="font-display text-base lg:text-lg font-semibold text-white mb-4 lg:mb-5">
                Habilidades
              </h3>
              <div className="space-y-4 lg:space-y-5">
                {skills.map((skill) => (
                  <ProgressBar key={skill.label} label={skill.label} value={skill.value} />
                ))}
              </div>
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
