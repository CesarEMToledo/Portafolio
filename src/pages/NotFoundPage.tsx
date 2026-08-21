import { Link } from 'react-router-dom'
import { HiOutlineFaceFrown } from 'react-icons/hi2'
import Container from '../components/ui/Container'

/** Shown for unknown routes and for a project id that doesn't exist. */
export default function NotFoundPage() {
  return (
    <section className="py-24">
      <Container className="max-w-lg text-center">
        <HiOutlineFaceFrown className="mx-auto h-12 w-12 text-brand-400" aria-hidden />
        <h1 className="mt-4 font-display text-2xl font-bold text-white">Página no encontrada</h1>
        <p className="mt-2 text-slate-400">
          Lo que buscas no existe o fue movido. Vuelve al inicio para seguir explorando.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow hover:opacity-90 transition-opacity"
        >
          Volver al inicio
        </Link>
      </Container>
    </section>
  )
}
