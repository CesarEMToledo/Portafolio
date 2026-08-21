import { HiOutlineSquares2X2 } from 'react-icons/hi2'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import { services } from '../../data/services'

/**
 * "Servicios que ofrezco" grid. Add/remove a service by editing
 * `src/data/services.ts` — the grid auto-adjusts column count.
 */
export default function Services() {
  return (
    <section id="servicios" className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading icon={HiOutlineSquares2X2} eyebrow="Servicios que ofrezco" />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
          {services.map(({ icon: Icon, title, description }, i) => (
            <Reveal key={title} index={i}>
              <Card className="h-full">
                <div className="inline-flex h-11 w-11 lg:h-14 lg:w-14 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300 mb-4 lg:mb-5">
                  <Icon className="h-5 w-5 lg:h-7 lg:w-7" aria-hidden />
                </div>
                <h3 className="font-display text-sm lg:text-lg font-semibold text-white">{title}</h3>
                <p className="mt-1.5 text-sm lg:text-base text-slate-400">{description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
