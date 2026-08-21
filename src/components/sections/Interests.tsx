import { HiOutlineHeart } from 'react-icons/hi2'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import { interests, hobbies } from '../../data/interests'

/**
 * "Intereses y Hobbies" section — a personal, lower-priority section
 * placed just above the final contact CTA. Both lists come from
 * `src/data/interests.ts`; push `{ icon, title, description }` to
 * either array to add an entry.
 */
export default function Interests() {
  return (
    <section id="intereses" className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading icon={HiOutlineHeart} eyebrow="Intereses y Hobbies" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <Reveal>
            <Card className="h-full">
              <h3 className="font-display text-base lg:text-lg font-semibold text-white mb-4 lg:mb-5">
                Intereses
              </h3>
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
              <h3 className="font-display text-base lg:text-lg font-semibold text-white mb-4 lg:mb-5">
                Hobbies
              </h3>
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
      </Container>
    </section>
  )
}
