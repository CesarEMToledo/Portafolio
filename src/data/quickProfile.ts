/**
 * "Perfil" section, right below the Hero: the areas a recruiter would
 * hire for, each one backed by projects from `src/data/projects.ts`
 * (`projectIds`). Current job, education, languages and location are
 * read from their own data files, so they never need updating here.
 */
import type { IconType } from 'react-icons'
import { HiOutlineCodeBracket, HiOutlineComputerDesktop, HiOutlineWifi } from 'react-icons/hi2'

export interface ProfileArea {
  icon: IconType
  title: string
  description: string
  skills: string[]
  projectIds: string[]
}

export const profileAreas: ProfileArea[] = [
  {
    icon: HiOutlineCodeBracket,
    title: 'Desarrollo web',
    description: 'Sistemas y sitios web, desde la base de datos hasta la interfaz.',
    skills: ['React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'MySQL'],
    projectIds: ['tlali', 'checora'],
  },
  {
    icon: HiOutlineComputerDesktop,
    title: 'Soporte técnico y administración',
    description: 'Atención a usuarios, mantenimiento de equipos, inventarios y reportes.',
    skills: ['Mantenimiento de PC', 'Windows', 'PowerShell', 'Excel avanzado', 'Power BI'],
    projectIds: ['kit-mantenimiento-pc'],
  },
  {
    icon: HiOutlineWifi,
    title: 'Redes e instalaciones',
    description: 'Instalación física y configuración, en casa y en oficina.',
    skills: ['Redes mesh', 'Cámaras IP', 'Domótica', 'Electricidad residencial'],
    projectIds: ['casa-inteligente', 'mudanza-plaza-comunitaria'],
  },
]
