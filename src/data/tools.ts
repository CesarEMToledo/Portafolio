/**
 * Tool categories (tabs) and tool cards for the "Herramientas" section —
 * hipervínculos a las herramientas que más usas para resolver problemas,
 * agrupadas por categoría, cada una con una breve descripción de para
 * qué sirve.
 *
 * A diferencia de `testimonials.ts` o `blog.ts`, aquí SÍ se incluye un
 * "starter kit" con herramientas reales y muy comunes en desarrollo web
 * (VS Code, GitHub, Figma, etc.) — son datos objetivos (nombre, URL,
 * para qué sirven), no afirmaciones personales que solo tú puedas
 * confirmar. Aun así, edita esta lista para que refleje exactamente las
 * herramientas que tú usas: quita las que no apliquen y agrega las que
 * falten siguiendo el mismo formato.
 *
 * Para agregar una categoría: agrega `{ id, label }` a `toolCategories`.
 * Para agregar una herramienta: agrega un objeto a `tools` cuyo
 * `categoryId` coincida con una de esas categorías.
 */
import type { Tool, ToolCategory } from '../types'

export const toolCategories: ToolCategory[] = [
  { id: 'codigo', label: 'Código y Desarrollo' },
  { id: 'diseno', label: 'Diseño' },
  { id: 'ia', label: 'IA y Productividad' },
  { id: 'hosting', label: 'Hosting y Despliegue' },
  { id: 'soporte', label: 'Soporte Técnico' },
  { id: 'redes', label: 'Redes y Domótica' },
]

export const tools: Tool[] = [
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    description: 'Editor de código principal para todo tipo de proyectos, con extensiones para casi cualquier lenguaje o framework.',
    url: 'https://code.visualstudio.com/',
    categoryId: 'codigo',
  },
  {
    id: 'github',
    name: 'GitHub',
    description: 'Control de versiones y alojamiento de repositorios; también uso Issues y Actions para organizar y automatizar proyectos.',
    url: 'https://github.com/',
    categoryId: 'codigo',
  },
  {
    id: 'postman',
    name: 'Postman',
    description: 'Pruebo y depuro APIs REST antes de conectarlas al frontend, documentando cada endpoint.',
    url: 'https://www.postman.com/',
    categoryId: 'codigo',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    description: 'Framework de utilidades CSS que uso para maquetar interfaces rápido y mantener un estilo consistente.',
    url: 'https://tailwindcss.com/',
    categoryId: 'codigo',
  },
  {
    id: 'figma',
    name: 'Figma',
    description: 'Diseño y prototipado de interfaces antes de programarlas, y para revisar mockups compartidos por clientes.',
    url: 'https://www.figma.com/',
    categoryId: 'diseno',
  },
  {
    id: 'canva',
    name: 'Canva',
    description: 'Creación rápida de gráficos, banners y material visual para presentaciones o redes sociales.',
    url: 'https://www.canva.com/',
    categoryId: 'diseno',
  },
  {
    id: 'capcut',
    name: 'CapCut',
    description: 'Edición de video para material de difusión, tutoriales y contenido de redes sociales.',
    url: 'https://www.capcut.com/',
    categoryId: 'diseno',
  },
  {
    id: 'genially',
    name: 'Genially',
    description: 'Presentaciones e infografías interactivas para capacitaciones y material didáctico.',
    url: 'https://genial.ly/',
    categoryId: 'diseno',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    description: 'Apoyo para investigar soluciones, redactar documentación y acelerar tareas repetitivas.',
    url: 'https://chatgpt.com/',
    categoryId: 'ia',
  },
  {
    id: 'notion',
    name: 'Notion',
    description: 'Organización de notas, documentación de proyectos y seguimiento de tareas pendientes.',
    url: 'https://www.notion.so/',
    categoryId: 'ia',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    description: 'Despliegue continuo de aplicaciones web frontend directamente desde GitHub, con vistas previas automáticas.',
    url: 'https://vercel.com/',
    categoryId: 'hosting',
  },
  {
    id: 'docker',
    name: 'Docker',
    description: 'Empaqueto aplicaciones en contenedores para que corran igual en desarrollo y producción.',
    url: 'https://www.docker.com/',
    categoryId: 'hosting',
  },
  {
    id: 'netlify',
    name: 'Netlify',
    description: 'Publicación de sitios estáticos y SPAs con despliegue automático; aquí vive el sitio de apoyo del Servicio Social IEEA.',
    url: 'https://www.netlify.com/',
    categoryId: 'hosting',
  },
  {
    id: 'excel',
    name: 'Microsoft Excel',
    description: 'Hojas de cálculo con fórmulas y validaciones para automatizar registros, inventarios y reportes.',
    url: 'https://www.microsoft.com/es-mx/microsoft-365/excel',
    categoryId: 'ia',
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    description: 'Tableros e informes visuales para convertir datos de hojas de cálculo en información fácil de leer.',
    url: 'https://www.microsoft.com/es-mx/power-platform/products/power-bi',
    categoryId: 'ia',
  },
  {
    id: 'rufus',
    name: 'Rufus',
    description: 'Creación de USB booteables para instalar o reinstalar Windows y Linux en equipos de clientes.',
    url: 'https://rufus.ie/',
    categoryId: 'soporte',
  },
  {
    id: 'ventoy',
    name: 'Ventoy',
    description: 'Una sola USB con varias imágenes ISO (instaladores y herramientas de rescate) para diagnóstico en sitio.',
    url: 'https://www.ventoy.net/',
    categoryId: 'soporte',
  },
  {
    id: 'hwinfo',
    name: 'HWiNFO',
    description: 'Revisión detallada de hardware y monitoreo de temperaturas y voltajes para diagnosticar fallas.',
    url: 'https://www.hwinfo.com/',
    categoryId: 'soporte',
  },
  {
    id: 'crystaldiskinfo',
    name: 'CrystalDiskInfo',
    description: 'Revisión del estado de salud (S.M.A.R.T.) de discos duros y SSD antes de que fallen.',
    url: 'https://crystalmark.info/en/software/crystaldiskinfo/',
    categoryId: 'soporte',
  },
  {
    id: 'anydesk',
    name: 'AnyDesk',
    description: 'Soporte técnico remoto para resolver problemas sin tener que ir hasta el equipo.',
    url: 'https://anydesk.com/',
    categoryId: 'soporte',
  },
  {
    id: 'malwarebytes',
    name: 'Malwarebytes',
    description: 'Limpieza de malware y adware en equipos lentos o infectados.',
    url: 'https://www.malwarebytes.com/',
    categoryId: 'soporte',
  },
  {
    id: 'advanced-ip-scanner',
    name: 'Advanced IP Scanner',
    description: 'Escaneo de la red local para ubicar cámaras, routers y dispositivos conectados.',
    url: 'https://www.advanced-ip-scanner.com/',
    categoryId: 'redes',
  },
  {
    id: 'speedtest',
    name: 'Speedtest',
    description: 'Medición de velocidad y latencia de internet antes y después de instalar una red mesh.',
    url: 'https://www.speedtest.net/',
    categoryId: 'redes',
  },
  {
    id: 'home-assistant',
    name: 'Home Assistant',
    description: 'Plataforma de domótica de código abierto para integrar dispositivos de distintas marcas y crear automatizaciones.',
    url: 'https://www.home-assistant.io/',
    categoryId: 'redes',
  },
  {
    id: 'smart-life',
    name: 'Smart Life',
    description: 'App para configurar focos, contactos y sensores inteligentes compatibles con Tuya, muy comunes y accesibles.',
    url: 'https://www.tuya.com/',
    categoryId: 'redes',
  },
]
