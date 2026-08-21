import { HiOutlineChatBubbleLeftRight } from 'react-icons/hi2'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import TestimonialsMarquee from '../ui/TestimonialsMarquee'
import { testimonials } from '../../data/testimonials'

/**
 * "Testimonios" section: an auto-scrolling belt of client reviews,
 * each tagged with the kind of project it refers to. Content comes
 * from `src/data/testimonials.ts` — see that file for how to edit it
 * (and note it ships with placeholder reviews since only real clients
 * can confirm real quotes).
 *
 * Uses `TestimonialsMarquee` (small cards, moves on its own, no
 * controls) rather than the bigger one-at-a-time `TestimonialsCarousel`
 * used on project detail pages — the two are deliberately different:
 * this is a quick, ambient "look how many happy clients" strip, while
 * the detail-page version is meant to be read in full.
 *
 * Placed right after "Proyectos" so the social proof follows directly
 * after visitors see the work it's talking about, before the
 * "Servicios" pitch.
 */
export default function Testimonials() {
  return (
    <section id="testimonios" className="py-16 lg:py-20 xl:py-24 overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeading
            icon={HiOutlineChatBubbleLeftRight}
            eyebrow="Testimonios"
            title="Lo que dicen mis clientes"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <TestimonialsMarquee items={testimonials} />
        </Reveal>
      </Container>
    </section>
  )
}
