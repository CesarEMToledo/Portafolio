import { HiCheckCircle } from 'react-icons/hi2'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import AnimatedCounter from '../ui/AnimatedCounter'
import { stats } from '../../data/profile'
import { distinctives } from '../../data/distinctives'

/**
 * Stats + "Lo que me distingue" checklist. Renders directly under the
 * `AboutMe` narrative section (both are part of the "Sobre mí" story,
 * split into two components for readability — `AboutMe` owns the
 * `sobre-mi` anchor used by navigation).
 */
export default function About() {
  return (
    <section className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Sobre mí" title="Un vistazo rápido" />
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-10 lg:mb-12">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <Reveal key={label} index={i}>
              <Card className="text-center h-full">
                <Icon className="mx-auto h-6 w-6 lg:h-8 lg:w-8 text-brand-300" aria-hidden />
                <AnimatedCounter
                  value={value}
                  className="mt-2 lg:mt-3 font-display text-2xl lg:text-3xl xl:text-4xl font-bold text-white"
                />
                <p className="mt-1 text-xs lg:text-sm text-slate-400">{label}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal>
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
      </Container>
    </section>
  )
}
