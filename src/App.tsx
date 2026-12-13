import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import RouteLoadingFallback from './components/ui/RouteLoadingFallback'

/**
 * Every route except `Home` is lazy-loaded (`React.lazy`) — each page
 * below only downloads its own code the first time someone actually
 * navigates there, instead of all of them being bundled into the one
 * file every visitor downloads just to see the homepage. `Home` stays
 * a normal top-of-file import since it's what most visitors land on
 * first — lazy-loading it would just add a loading flash for no
 * benefit. This is what keeps the initial page load fast as more
 * pages get added over time: a new route is one more small chunk, not
 * more weight on every visitor's first load.
 *
 * Adding a new page: create it in `src/pages/`, import it the same
 * lazy way as the others below, and add a `<Route>` for it — nothing
 * else in this file needs to change.
 */
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'))
const ExperienceDetailPage = lazy(() => import('./pages/ExperienceDetailPage'))
const CertificatesPage = lazy(() => import('./pages/CertificatesPage'))
const ToolsPage = lazy(() => import('./pages/ToolsPage'))
const BlogPage = lazy(() => import('./pages/BlogPage'))
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const CvPage = lazy(() => import('./pages/CvPage'))

/**
 * Route table. `Layout` renders the navbar + footer once and every
 * page renders inside it via `<Outlet />`. The `<Suspense>` boundary
 * wraps every route so a lazy-loaded page's chunk downloading shows
 * `RouteLoadingFallback` briefly instead of an error — `Home` doesn't
 * need it (it's not lazy) but Suspense only activates for a lazy
 * child that's actually loading, so it's harmless to wrap everything.
 *
 * - `/`                  → Home (all the single-page sections)
 * - `/proyectos`         → full projects grid ("ver todos los proyectos")
 * - `/proyectos/:id`     → one project's detail page (repo, demo, video, gallery)
 * - `/experiencia/:id`   → one role's detail page (logros, tareas, propuestas...)
 * - `/certificados`      → full certificates grid ("ver todos los certificados")
 * - `/herramientas`      → full tools grid ("ver todas las herramientas")
 * - `/blog`              → full blog post grid ("ver todos los blogs"), with a category menu
 * - `/blog/:id`          → one post's detail page (full content + "ver publicación original")
 *
 * These full-listing routes share their path with the matching
 * homepage section's `id` (e.g. `/certificados` vs `<section
 * id="certificados">`) — that's intentional and not a conflict: the
 * navbar always targets the homepage anchor (`/#certificados`), never
 * this route, so both can coexist exactly like `/proyectos` already
 * does next to `<section id="proyectos">`.
 */
export default function App() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <Routes>
        {/* CV imprimible, sin navbar ni footer. */}
        <Route path="/cv" element={<CvPage />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos" element={<ProjectsPage />} />
          <Route path="/proyectos/:id" element={<ProjectDetailPage />} />
          <Route path="/experiencia/:id" element={<ExperienceDetailPage />} />
          <Route path="/certificados" element={<CertificatesPage />} />
          <Route path="/herramientas" element={<ToolsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
