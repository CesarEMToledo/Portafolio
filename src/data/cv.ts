/**
 * Ajustes del CV (página /cv y PDF de "Descargar CV").
 *
 * El CV se arma solo con los datos del portafolio:
 *  - Encabezado y Perfil ......... profile.ts (summary, email, phone)
 *  - Experiencia ................. experience.ts (cvBullets, o bullets)
 *  - Educación ................... experience.ts (education + courses)
 *  - Proyectos ................... projects.ts (los que tienen cvOrder)
 *  - Certificaciones ............. certificates.ts (los que tienen inCv: true)
 *  - Idiomas ..................... languages.ts
 * Aquí solo queda lo que no vive en otra parte: cómo agrupar las
 * habilidades técnicas en el CV.
 *
 * Para regenerar el PDF después de cambiar algo: `npm run cv`.
 */
export interface CvSkillGroup {
  label: string
  items: string[]
}

export const cvSkillGroups: CvSkillGroup[] = [
  {
    label: 'Desarrollo web',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Fastify', 'Tailwind CSS', 'Vite', 'Expo', 'Git y GitHub'],
  },
  { label: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'SQL', 'Firebase'] },
  { label: 'Otros lenguajes', items: ['Python', 'Batch', 'PowerShell'] },
  {
    label: 'Soporte técnico',
    items: ['mantenimiento preventivo y correctivo', 'formateo', 'respaldo y recuperación', 'diagnóstico de hardware', 'instalación de software y drivers'],
  },
  {
    label: 'Redes e instalaciones',
    items: ['redes e implementación de redes mesh', 'cableado', 'cámaras de seguridad (CCTV/IP)', 'domótica e IoT', 'electricidad residencial'],
  },
  {
    label: 'Ofimática y diseño',
    items: ['Excel avanzado (fórmulas, tablas dinámicas, reportes)', 'Power BI', 'Word', 'PowerPoint', 'Figma', 'Filmora', 'Genially'],
  },
  { label: 'En formación', items: ['instalación y mantenimiento de aires acondicionados'] },
]
