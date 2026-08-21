# CEMT. — Portafolio de César Emmanuel Medina Toledo

Portafolio personal construido con **React + TypeScript + Vite + Tailwind CSS**. Es 100% responsivo (móvil, tablet, escritorio) y todo el contenido vive en archivos de datos separados de los componentes, para que puedas agregar proyectos, certificados, experiencia, hobbies, etc. sin tocar código de UI.

## Requisitos

- Node.js 18 o superior
- npm

## Puesta en marcha

```bash
npm install
npm run dev       # servidor de desarrollo con recarga en caliente
npm run build     # build de producción (carpeta dist/)
npm run preview   # sirve el build de producción localmente
```

## ⚠️ Pendiente: contenido con texto de marcador de posición

Estas partes están construidas y funcionando, pero con **texto de marcador de posición** que no inventa datos reales tuyos — reemplázalo antes de publicar:

- `src/data/aboutMe.ts`, `src/data/experience.ts` y `src/data/blog.ts` ya tienen contenido real completo — no queda texto de marcador de posición en ninguno.
- `src/data/projects.ts` — la lista se recortó a los 5 proyectos reales que pediste: `ieea-plataforma`, `app-servicios-domicilio`, `app-gestion-constructora`, `sasa` y `plataforma-propiedades` (se quitaron `portafolio-personal` y `tamux-tech-gaming`, junto con su testimonio de ejemplo en `testimonials.ts`). El proyecto `ieea-plataforma` ("Sitio de Apoyo — Servicio Social IEEA") ya tiene tu contenido real y capturas reales del sitio (`https://ss-ieeacz2406-tecnmvalles.netlify.app/`); solo le falta `repoUrl` — agrégalo en cuanto tengas la URL del repositorio a la mano (hay un comentario `⏳ Pendiente` justo donde va). `app-servicios-domicilio` tenía un `repoUrl` de ejemplo apuntando a un usuario de GitHub que no era el tuyo — se quitó (también con un comentario `⏳ Pendiente`) para no dejar un enlace roto; agrégalo de nuevo con la URL real una vez que subas ese proyecto a tu cuenta real (`https://github.com/CesarEMToledo`). También sigue usando mockups ilustrados de ejemplo en su `gallery` (no capturas reales); reemplázalos cuando tengas capturas reales. `app-gestion-constructora`, `sasa` y `plataforma-propiedades` son reales pero aún no tienen `repoUrl`/`liveUrl` ni capturas — agrégalos en cuanto el desarrollo avance lo suficiente. Los antiguos proyectos `demo-*` de solo vista previa ya fueron eliminados del archivo.

## Sitio con varias páginas (routing)

El sitio usa `react-router-dom`:

- `/` — la página principal de una sola vista con todas las secciones.
- `/proyectos` — listado completo de proyectos con filtro por categoría ("ver todos los proyectos").
- `/proyectos/:id` — página de detalle de un proyecto: descripción larga (o contenido con imágenes intercaladas), highlights, documentos, galería de fotos en carrusel, botón al repositorio, botón al sitio en vivo, video de muestra embebido, y enlace a la experiencia laboral vinculada (cada uno solo aparece si el proyecto tiene ese campo).
- `/experiencia/:id` — página de detalle de un puesto, con logros, detalle de tareas, cosas a destacar, propuestas realizadas y los proyectos vinculados a él (cada sección solo aparece si tiene contenido).
- `/certificados` — listado completo de certificados con menú de categorías.
- `/herramientas` — listado completo de herramientas con menú de categorías.
- `/blog` — listado completo de publicaciones con menú de categorías.
- `/blog/:id` — página de detalle de una publicación: contenido completo, video, enlaces de compra y/o enlace a la publicación original (cada uno solo si está presente).

El navbar y el footer viven en `src/components/layout/Layout.tsx` y se muestran en todas las páginas. Todas las páginas excepto la principal se cargan con `React.lazy` (ver `src/App.tsx`) — el código de `/proyectos/:id`, `/blog`, etc. solo se descarga la primera vez que alguien entra ahí, no de entrada al cargar `/`.

## Estructura del proyecto

```
src/
  types/index.ts          Interfaces TypeScript de todo el contenido (Project, Service, etc.)
  data/                    ⭐ TODO el contenido del sitio vive aquí (ver abajo)
    siteConfig.ts            Interruptores: secciones completas (sectionsConfig) y features sueltas (featureFlags)
    projectCategories.ts     Categorías de proyecto + su interruptor individual
  pages/                   Una página = una ruta (Home, ProjectsPage, ProjectDetailPage, ExperienceDetailPage, ToolsPage, BlogPage, BlogDetailPage, CertificatesPage, NotFoundPage)
  components/
    layout/                Navbar, Footer, Layout (envoltura de cada página) y ScrollToTop
    sections/               Una sección de la página de inicio = un componente
    ui/                     Piezas reutilizables (Card, Badge, Tabs, ProgressBar, ProjectCard...)
  hooks/
    useTheme.ts             Lógica del toggle claro/oscuro
    useInspectDeterrent.ts  Disuasivo cosmético anti-inspección (ver sección "Seguridad")
public/
  images/projects/          Miniaturas de proyectos (SVG originales, ver sección de imágenes)
  documents/projects/       PDFs y otros documentos adjuntos a un proyecto (campo `documents`)
  cv/                        CV en PDF
  certificados/              PDFs de certificados
  _headers                   Cabeceras de seguridad para Netlify (ver "Seguridad")
```

La página de inicio (`src/pages/Home.tsx`) solo importa y ordena componentes de sección — para reordenar secciones, reordena las líneas ahí y actualiza `src/data/navigation.ts` para que el menú coincida. Las rutas en sí se definen en `src/App.tsx`.

## Orden de secciones (reorganizado)

El diseño original agrupaba las secciones en un orden más "showcase". Aquí se reorganizaron en un flujo más profesional, pensado en cómo lee un reclutador o cliente:

1. **Hero** — quién eres, de un vistazo
2. **Sobre mí** — estadísticas + "lo que te distingue" (credibilidad inmediata) + intereses/hobbies
3. **Experiencia, Educación y Habilidades** — trayectoria profesional, cursos, stack técnico e idiomas (opcional, ver abajo), todo en una sola sección/entrada de menú (ver el comentario al inicio de `Experience.tsx`)
4. **Herramientas** — hipervínculos a las herramientas que más usas para resolver problemas, con menú de categorías
5. **Proyectos Destacados** — prueba de las habilidades anteriores
6. **Testimonios** — reseñas de clientes
7. **Servicios** — qué puedes ofrecer
8. **Certificados** — credenciales adicionales
9. **Blog** — artículos/publicaciones
10. **Contacto** — llamado a la acción de cierre (vive en el footer, en todas las páginas)

### Activar o desactivar una sección completa

Cada sección de la lista de arriba (excepto Hero y Contacto, que son permanentes) tiene un interruptor en `src/data/siteConfig.ts` (`sectionsConfig`):

```ts
{ id: 'blog', label: 'Blog', enabled: true },
```

Cambia `enabled` a `false` para quitar esa sección **tanto de la página como del menú de navegación**, a la vez y sin tocar ningún otro archivo — útil si, por ejemplo, todavía no tienes contenido de blog listo para publicar. Vuelve a poner `true` cuando quieras que reaparezca.

## Cómo agregar contenido nuevo

Todo el contenido es un arreglo tipado en `src/data/*.ts`. Agregar una entrada nueva es **agregar un objeto al arreglo** — el componente correspondiente ya sabe renderizarlo.

### Agregar un proyecto nuevo

1. Coloca una miniatura en `public/images/projects/mi-proyecto.png` (o `.svg`/`.jpg`).
2. Abre `src/data/projects.ts` y agrega:

```ts
{
  id: 'mi-proyecto', // también es el slug de la URL: /proyectos/mi-proyecto
  title: 'Mi Proyecto Nuevo',
  description: 'Breve descripción de qué hace (se usa en las tarjetas).',
  categoryId: 'desarrollo-web', // debe existir en src/data/projectCategories.ts
  tags: ['React', 'Node.js'],
  image: '/images/projects/mi-proyecto.png',

  // Descripción larga para la página de detalle — usa UNA de las dos:
  longDescription: 'Descripción más larga, un solo párrafo.', // opción simple
  content: [ // opción con imágenes intercaladas en el texto, en el orden que quieras
    { type: 'paragraph', text: 'Primero resolví X...' },
    { type: 'image', image: '/images/projects/gallery/mi-proyecto-1.png', alt: 'Panel principal', caption: 'Panel principal' },
    { type: 'paragraph', text: 'Después implementé Y...' },
  ],

  highlights: ['Punto clave 1', 'Punto clave 2'], // opcional, lista en la página de detalle
  documents: [ // opcional, botones de descarga en la página de detalle
    { label: 'Manual de usuario (PDF)', url: '/documents/projects/mi-proyecto-manual.pdf' },
  ],
  repoUrl: 'https://github.com/usuario/mi-proyecto', // opcional
  liveUrl: 'https://mi-proyecto.com', // opcional — solo si el proyecto YA está en línea; muestra el botón "Ver sitio en vivo" en la tarjeta y en "Ver más" (ver nota abajo)
  videoUrl: 'https://www.youtube.com/embed/VIDEO_ID', // opcional, video de muestra
  gallery: [ // opcional, se muestra como carrusel de fotos en la página de detalle
    { image: '/images/projects/gallery/mi-proyecto-1.png', caption: 'Pantalla principal' },
    { image: '/images/projects/gallery/mi-proyecto-2.png', caption: 'Otra vista' },
  ],
  experienceId: 'exp-nuevo-trabajo', // opcional — vincula el proyecto a un puesto de src/data/experience.ts
  featured: true, // opcional: si es true, aparece en la vista previa de la página de inicio
}
```

Con solo esto, el proyecto aparece automáticamente en `/proyectos`, y en `/proyectos/mi-proyecto` se genera su página de detalle con lo que hayas llenado (repo, demo, video, galería, highlights, documentos). Los campos que no llenes simplemente no muestran su botón/sección correspondiente — por ejemplo, sin `gallery` la página muestra un aviso de "aún no hay fotos" en vez de un carrusel vacío.

**Botón "Ver sitio en vivo":** solo pon `liveUrl` una vez que el proyecto esté realmente en línea — mientras no lo esté, simplemente no lo incluyas. El botón aparece tanto en la tarjeta del proyecto como en su página de detalle. Si alguna vez quieres ocultar ese botón en **todo el sitio** a la vez (por ejemplo, varias demos caídas al mismo tiempo) sin quitar `liveUrl` de cada proyecto uno por uno, cambia `liveSiteButton` a `false` en `featureFlags` dentro de `src/data/siteConfig.ts`.

**Vincular un proyecto a una experiencia laboral:** si el proyecto se hizo como parte de un trabajo, agrégale `experienceId` con el `id` de ese puesto en `src/data/experience.ts`. Con eso, la página del proyecto muestra un enlace "Parte de [puesto] en [organización]", y la página de esa experiencia (`/experiencia/:id`) lista automáticamente el proyecto bajo "Proyectos relacionados" — no hace falta configurar nada en el otro lado.

### Categorías de proyectos — agregar una nueva o desactivar una vacía

Las categorías de proyecto (Desarrollo Web, Ciencia de Datos, Domótica, etc.) viven en `src/data/projectCategories.ts`, no en `projects.ts`:

```ts
{ id: 'ciencia-datos', label: 'Ciencia de Datos', enabled: true },
```

- **Agregar una categoría nueva:** agrega un objeto aquí con un `id` único, y úsalo como `categoryId` en cualquier proyecto de `projects.ts` — su pestaña de filtro aparece sola en `/proyectos`.
- **Desactivar una categoría vacía por un tiempo:** cambia su `enabled` a `false`. Eso quita esa categoría (su pestaña Y cualquier proyecto que la use) tanto de la página principal como de `/proyectos`, a la vez — útil si, por ejemplo, llevas meses sin un proyecto de "Domótica" pero sabes que tendrás otro más adelante y no quieres borrar la categoría por completo. Vuelve a poner `true` cuando agregues el siguiente proyecto de esa categoría.

### Agregar una herramienta nueva

En `src/data/tools.ts`, agrega un objeto a `tools`:

```ts
{
  id: 'mi-herramienta',
  name: 'Nombre de la Herramienta',
  description: 'Para qué la usas / por qué está en tu kit.',
  url: 'https://ejemplo.com',
  categoryId: 'codigo', // debe existir en toolCategories, en el mismo archivo
}
```

¿Necesitas una categoría nueva? Agrégala primero a `toolCategories` en ese mismo archivo, igual que con `projectCategories`.

### Agregar una entrada de blog nueva

En `src/data/blog.ts`, agrega un objeto a `blogPosts`:

```ts
{
  id: 'mi-articulo', // también es el slug de /blog/mi-articulo
  title: 'Título del Artículo',
  excerpt: 'Resumen breve que se ve en la tarjeta.',
  content: ['Primer párrafo.', 'Segundo párrafo.'], // opcional, texto completo en la página de detalle
  image: '/images/blog/mi-articulo.svg', // opcional, portada
  date: 'Ene 2026', // opcional
  tag: 'Desarrollo Web', // opcional, también arma el menú de categorías en /blog
  url: 'https://donde-mas-publicaste-esto.com', // opcional, "Ver publicación original"
  videoUrl: 'https://www.youtube.com/embed/VIDEO_ID', // opcional
  purchaseLinks: [{ label: 'Comprar en Amazon', url: 'https://...' }], // opcional, para promocionar un producto
}
```

### Agregar un certificado nuevo

1. Coloca el PDF en `public/certificados/mi-certificado.pdf`.
2. En `src/data/certificates.ts`, agrega un objeto a `certificates`:

```ts
{
  id: 'cert-nuevo',
  title: 'Nombre del Curso',
  issuer: 'Plataforma (Udemy, Coursera, etc.)',
  categoryId: 'web', // debe existir en certificateCategories
  fileUrl: '/certificados/mi-certificado.pdf',
}
```

¿Necesitas una categoría nueva (ej. "Cloud")? Agrégala primero a `certificateCategories`:

```ts
{ id: 'cloud', label: 'Cloud' }
```

### Agregar experiencia laboral nueva

En `src/data/experience.ts`, agrega el nuevo puesto **al inicio** del arreglo `experience` (se muestra más reciente primero) y marca `current: true` solo en tu puesto actual:

```ts
{
  id: 'exp-nuevo-trabajo', // también es el slug de /experiencia/exp-nuevo-trabajo
  period: '2026 - Actualidad',
  role: 'Nuevo Puesto',
  organization: 'Empresa',
  location: 'Ciudad, Estado',
  current: true,
  bullets: ['Responsabilidad 1', 'Responsabilidad 2'], // se ven directo en el timeline

  // Todo lo de abajo es opcional y solo aparece en la página "Ver más"
  // de este puesto (/experiencia/exp-nuevo-trabajo):
  summary: 'Uno o dos párrafos de contexto sobre el puesto.',
  achievements: ['Un logro concreto y medible si es posible.'],
  taskDetails: ['Detalle más granular de una tarea del día a día.'],
  highlights: ['Algo que te distinguió: un reconocimiento, una responsabilidad extra.'],
  proposals: ['Una propuesta o mejora que planteaste.'],
}
```

No olvides quitar `current: true` del puesto anterior. Cualquiera de los cinco campos opcionales que dejes fuera simplemente no aparece como sección en la página de detalle — no necesitas llenarlos todos.

### Agregar un hobby o interés nuevo

En `src/data/interests.ts`, agrega un objeto a `hobbies` o `interests`:

```ts
{ icon: MiIconoDeReactIcons, title: 'Nuevo hobby', description: 'Breve descripción.' }
```

Los íconos vienen de [`react-icons`](https://react-icons.github.io/react-icons/) — importa el que quieras usar desde el set que prefieras (`hi2`, `fa`, `gi`, `si`, etc.).

### Agregar una tecnología o habilidad

- **Tecnología** (ícono): agrega un objeto a `techStack` en `src/data/skills.ts`.
- **Habilidad con barra de progreso**: agrega `{ label: 'Nueva habilidad', value: 80 }` a `skills` en el mismo archivo.

### Agregar o editar un idioma

El subapartado "Idiomas" (dentro de "Experiencia, Educación y Habilidades", justo debajo de "Habilidades y Tecnologías") lista los idiomas que manejas y tu nivel en cada uno. En `src/data/languages.ts`, agrega o edita un objeto en el arreglo `languages`:

```ts
{ name: 'Francés', level: 'A2' }
```

`level` es texto libre — puede ser un nivel MCER ("A1"–"C2") o algo como "Nativo"; se muestra tal cual lo escribas. Si en algún momento quieres ocultar todo el apartado de Idiomas sin borrar `src/data/languages.ts`, cambia `languagesSection` a `false` en `featureFlags` dentro de `src/data/siteConfig.ts` — el resto de la sección no se ve afectado.

### Agregar un servicio

Agrega un objeto a `src/data/services.ts` con `icon`, `title` y `description`.

### Cambiar datos de contacto, CV, redes sociales

Todo eso vive en `src/data/profile.ts`: nombre, título, frase, ubicación, correo, ruta del CV y enlaces sociales (GitHub, LinkedIn, correo).

## Sobre las imágenes del sitio

El hero, la ilustración de la sección de experiencia, la foto del footer y el logo usan tu propio arte (las 4 imágenes que compartiste), ya optimizadas y guardadas en `public/images/`:

- `public/images/hero.jpg` — escritorio con monitores, letrero "GAME OVER", letrero de control neón y el personaje con el kanji "侍" en la sudadera. Usada en `src/components/sections/HeroIllustration.tsx`.
- `public/images/experience-workspace.jpg` — escena de espacio de trabajo nocturno junto al timeline de experiencia. Usada en `src/components/sections/ExperienceIllustration.tsx`.
- `public/images/footer-rooftop.jpg` — silueta viendo el horizonte al atardecer, usada como imagen decorativa en la tarjeta de contacto del footer (`src/components/layout/Footer.tsx`).
- `public/images/logo-wordmark.png` (+ `logo-wordmark-light.png` para el tema claro) — el wordmark "CEMT." con el ícono de control, recortado y con el fondo negro convertido a transparencia. Usado por `src/components/ui/Logo.tsx` (ver siguiente sección).
- `public/images/projects/*.svg` — una miniatura ilustrada distinta por proyecto (dashboard, app móvil, navegador, torre de PC). Estos siguen siendo SVG hechos a mano.
- `public/images/projects/gallery/*.svg` — 2 mockups de "capturas de pantalla" por proyecto para la galería en carrusel de cada página de detalle. También SVG hechos a mano.

> Nota técnica: las 4 imágenes que compartiste son arte rasterizado (PNG) con muchísimo detalle e iluminación — no se convirtieron a SVG vectorial porque una vectorización automática (`potrace` y herramientas similares) destruye ese tipo de detalle y termina viéndose peor, no mejor. Se usan directamente como `<img>`, comprimidas para que carguen rápido.

Si más adelante quieres cambiar cualquiera de estas imágenes:

1. **Hero**: reemplaza `public/images/hero.jpg` por tu nuevo archivo (mismo nombre, o actualiza la ruta en `HeroIllustration.tsx`).
2. **Miniaturas de proyectos**: sustituye el archivo `.svg` correspondiente en `public/images/projects/` por tu imagen (mismo nombre o actualiza la ruta `image` en `src/data/projects.ts`).
3. **Experiencia**: reemplaza `public/images/experience-workspace.jpg` (mismo patrón).
4. **Footer**: reemplaza `public/images/footer-rooftop.jpg`.

## Logo y tipografía

El logo (`src/components/ui/Logo.tsx`, usado en el navbar y el footer) es una imagen real, no texto estilizado: el wordmark "CEMT." + el ícono de control que compartiste, con el fondo negro original convertido a transparencia y recortado (`public/images/logo-wordmark.png`). Esto es justo lo que ninguna fuente puede reproducir por sí sola.

Como el arte original es blanco sobre transparente, hay una segunda variante (`public/images/logo-wordmark-light.png`, con el texto en tono oscuro) que se usa automáticamente en el tema claro — el mismo patrón `html.light ...` que usa el resto del sitio para el modo claro, definido en `src/index.css` (`html.light .logo-wordmark`). Si reemplazas el logo, genera también una variante clara con buen contraste sobre fondo blanco, o el logo se verá invisible al cambiar de tema.

El subtítulo "PORTAFOLIO" bajo el wordmark sigue siendo texto real (no imagen) en Plus Jakarta Sans, para mantenerlo accesible/seleccionable.

Tipografías: **Poppins** (pesos 500–900) para títulos y números destacados; **Plus Jakarta Sans** (pesos 400–800) para el resto del texto. Ambas se cargan desde Google Fonts en `index.html` — si quieres cambiarlas, actualiza ese `<link>` y los nombres en `tailwind.config.js` (`fontFamily.display` / `fontFamily.sans`).

## Tema claro/oscuro

El sitio es oscuro por defecto (como el diseño original). El botón con ícono de sol/luna en la barra de navegación alterna a un tema claro completo — la paleta de colores para ambos modos vive en `tailwind.config.js` (colores `brand` y `surface`) y en el bloque `@layer utilities` de `src/index.css`, que remapea la paleta oscura a equivalentes claros.

## Despliegue

El comando `npm run build` genera un sitio estático en `dist/`, listo para desplegar en cualquier hosting estático (Vercel, Netlify, GitHub Pages, etc.).

Como el sitio ahora tiene varias rutas (`/proyectos`, `/proyectos/:id`), el hosting necesita redirigir cualquier ruta a `index.html` para que funcione al recargar la página o entrar directo a un link:

- **Netlify**: ya incluido en `public/_redirects`.
- **Vercel**: ya incluido en `vercel.json`.
- **GitHub Pages / otro hosting estático simple**: revisa la documentación del proveedor para configurar un "SPA fallback" a `index.html`. Ojo: GitHub Pages no permite configurar cabeceras HTTP personalizadas, así que en ese hosting solo aplican las protecciones que van dentro del propio HTML (ver "Seguridad" abajo), no las de `public/_headers`.

## Seguridad

El sitio es 100% estático (sin backend propio, sin claves de API, sin formulario que envíe datos a ningún lado — el botón de contacto es un `mailto:` normal), así que la superficie de ataque real es pequeña. Aun así, esto es lo que trae configurado:

- **Content-Security-Policy (CSP):** restringe desde qué orígenes puede cargar scripts, estilos, fuentes, imágenes e iframes — una defensa real contra scripts inyectados (XSS). Se inyecta SOLO en el build de producción (`npm run build`), nunca en `npm run dev`, mediante el plugin `productionSecurityHeaders` en `vite.config.ts` — así no rompe el Fast Refresh del servidor de desarrollo, que necesita poder inyectar su propio script. Si agregas un dominio externo nuevo (otra fuente, otro servicio de embebidos, etc.), tendrás que agregarlo a la política en `vite.config.ts` (y en `public/_headers`/`vercel.json`, ver abajo) o el navegador lo bloqueará silenciosamente — revisa la consola del navegador si algo externo deja de cargar después de un cambio así.
- **Cabeceras de seguridad reales:** `public/_headers` (Netlify) y `vercel.json` (Vercel) configuran la misma CSP como cabecera HTTP real — más fuerte que la etiqueta `<meta>` (más difícil de quitar, y soporta `frame-ancestors`, que bloquea que el sitio se pueda embeber dentro de otro sitio) — más `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` y `Strict-Transport-Security`. Si cambias de hosting, revisa si soporta uno de estos dos formatos o si necesita el suyo propio.
- **Sin mapas de código (source maps) en producción:** `build.sourcemap: false` en `vite.config.ts` — el JavaScript que se publica queda minificado sin un mapa que lo traduzca de vuelta a los archivos y nombres originales.
- **Sin dependencias con vulnerabilidades conocidas:** verificado con `npm audit` (0 encontradas al momento de escribir esto) — vale la pena correrlo de nuevo después de actualizar dependencias.
- **Disuasivo anti-inspección (opcional):** `src/hooks/useInspectDeterrent.ts`, activado vía `featureFlags.discourageInspect` en `src/data/siteConfig.ts`, bloquea el clic derecho y los atajos de teclado comunes para abrir las herramientas de desarrollador. **Léelo antes de confiar en él** — el archivo explica en detalle por qué esto es un disuasivo cosmético y no protección real: cualquier sitio web tiene que entregarle su HTML/CSS/JS completo al navegador de quien lo visita para poder funcionar, así que ese código ya está en la máquina de cualquier visitante en cuanto carga la página, en una forma que su navegador puede leer y ejecutar — no existe una forma de evitar eso sin dejar de tener un sitio web. Quien de verdad quiera ver el código puede abrir las herramientas de desarrollador desde el menú del navegador (en vez del atajo de teclado), usar `view-source:`, o simplemente pedir la página con `curl`. Cambia `discourageInspect` a `false` si alguna vez te estorba a ti o a tus visitantes.

## Fácil de escalar

Un par de decisiones pensadas para que agregar contenido nuevo (o una página nueva) no vaya haciendo el sitio más lento con el tiempo:

- **Cada página es su propio "chunk":** todas las rutas excepto la principal se cargan con `React.lazy` (`src/App.tsx`), así que el código de `/blog`, `/proyectos/:id`, etc. no se descarga hasta que alguien entra ahí. Agregar una página nueva es agregar un `lazy(() => import(...))` más — no hace más pesada la carga inicial de la página principal.
- **Todo el contenido es datos, no componentes:** como se explica en "Cómo agregar contenido nuevo" arriba, cada proyecto/certificado/herramienta/publicación nuevo es un objeto en un arreglo tipado — nunca hace falta tocar un componente ni duplicar JSX para agregar una entrada más.
- **Categorías e interruptores desacoplados del contenido:** las categorías de proyecto/certificado/herramienta y los interruptores de sección/feature viven en sus propios archivos pequeños (`projectCategories.ts`, `siteConfig.ts`), así que crecer la lista de categorías o secciones no implica editar los componentes que las muestran.
