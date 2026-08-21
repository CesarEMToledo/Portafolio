/**
 * ⚠️ RESEÑAS GENÉRICAS DE MARCADOR DE POSICIÓN — se agregaron solo para
 * que la sección de Testimonios no se vea vacía mientras consigues
 * reseñas reales. `name` y `role` son nombres/cargos genéricos
 * inventados (no personas reales) y `quote` es un comentario plausible
 * pero genérico sobre cada proyecto — no cites cifras ni resultados
 * específicos que no puedas respaldar. En cuanto tengas reseñas reales
 * de tus clientes, reemplaza estas entradas (o bórralas) con su
 * nombre, cargo y comentario real.
 *
 * `tag` es una etiqueta libre que describe el tipo de proyecto al que
 * se refiere la reseña (ej. "Web App", "Aplicación Móvil",
 * "Mantenimiento de Hardware").
 *
 * `projectId`, si se agrega, debe coincidir con el `id` de un proyecto
 * en `src/data/projects.ts` — esa reseña aparecerá también al final de
 * la página de detalle de ese proyecto. Omite `projectId` para una
 * reseña general que solo aparezca en el carrusel de la página
 * principal.
 */
import type { Testimonial } from '../types'

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Elena Ramírez',
    role: 'Coordinación IEEA, Ciudad Valles',
    quote:
      'La plataforma resolvió algo que nos quitaba mucho tiempo: repetir las mismas dudas del Servicio Social a cada prestador nuevo. Ahora los mandamos directo al sitio y ahí encuentran todo.',
    tag: 'Web App',
    projectId: 'ieea-plataforma',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Jorge Martínez',
    role: 'Cliente particular',
    quote:
      'Muy fácil de usar para agendar el servicio que necesitaba. La app es clara y no tuve que preguntar nada para entender cómo funcionaba.',
    tag: 'Aplicación Móvil',
    projectId: 'app-servicios-domicilio',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Patricia Hernández',
    role: 'Administración, constructora local',
    quote:
      'Antes llevábamos el control de materiales y avances en hojas sueltas. Con la app de gestión todo quedó en un solo lugar y es mucho más fácil dar seguimiento.',
    tag: 'Web App',
    projectId: 'app-gestion-constructora',
    rating: 4,
  },
  {
    id: 't4',
    name: 'Roberto Salinas',
    role: 'Encargado de sistemas, SASA',
    quote:
      'La actualización de SASA se siente más rápida y ordenada que la versión anterior. El cambio se notó desde el primer día de uso.',
    tag: 'Web App',
    projectId: 'sasa',
    rating: 5,
  },
  {
    id: 't5',
    name: 'Miriam Torres',
    role: 'Agente inmobiliaria',
    quote:
      'Publicar propiedades y darles seguimiento a los interesados es mucho más ágil ahora que antes de tener la plataforma. Se nota que está pensada para el día a día del trabajo inmobiliario.',
    tag: 'Web App',
    projectId: 'plataforma-propiedades',
    rating: 5,
  },
  {
    id: 't6',
    name: 'Diego Castillo',
    role: 'Cliente particular',
    quote:
      'Buena comunicación durante todo el proyecto y entregó justo lo que se había platicado desde el inicio. Sin duda volvería a contactarlo para otro proyecto.',
    tag: 'Servicio General',
    rating: 5,
  },
]
