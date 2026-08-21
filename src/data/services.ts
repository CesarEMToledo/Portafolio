/**
 * "Servicios que ofrezco" cards. To add a new service, push another
 * object with an icon (from react-icons), a title and a short
 * description — the grid layout adapts automatically.
 */
import type { Service } from '../types'
import {
  HiOutlineCodeBracket,
  HiOutlineWrenchScrewdriver,
  HiOutlineCpuChip,
  HiOutlineVideoCamera,
  HiOutlineWifi,
  HiOutlineHomeModern,
  HiOutlineBoltSlash,
} from 'react-icons/hi2'

export const services: Service[] = [
  {
    icon: HiOutlineCodeBracket,
    title: 'Desarrollo Web',
    description: 'Sitios web modernos, rápidos y responsivos.',
  },
  {
    icon: HiOutlineWrenchScrewdriver,
    title: 'Soporte y Mantenimiento de PC/Laptops',
    description: 'Diagnóstico, reparación y mantenimiento preventivo.',
  },
  {
    icon: HiOutlineCpuChip,
    title: 'Armado de PCs a la Medida',
    description: 'Equipos personalizados según tus necesidades y presupuesto.',
  },
  {
    icon: HiOutlineVideoCamera,
    title: 'Instalación de Cámaras Web',
    description: 'Instalación y configuración de sistemas CCTV IP o análogicas.',
  },
  {
    icon: HiOutlineWifi,
    title: 'Instalación de Red Mesh (WiFi)',
    description: 'Diseño e instalación de redes mesh para máxima cobertura y estabilidad.',
  },
  {
    icon: HiOutlineHomeModern,
    title: 'Domótica e IoT',
    description: 'Automatización de hogares y negocios con dispositivos inteligentes.',
  },
  {
    icon: HiOutlineBoltSlash,
    title: 'Electricidad Básica',
    description: 'Instalaciones básicas, tomas, apagadores, iluminación y más.',
  },
]
