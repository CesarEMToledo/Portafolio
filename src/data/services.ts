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
  HiOutlineBolt,
  HiOutlineTableCells,
  HiOutlinePaintBrush,
} from 'react-icons/hi2'

export const services: Service[] = [
  {
    icon: HiOutlineCodeBracket,
    title: 'Desarrollo Web',
    description: 'Sitios web y aplicaciones modernas, rápidas y responsivas, listas para publicarse en línea.',
  },
  {
    icon: HiOutlineWrenchScrewdriver,
    title: 'Soporte y Mantenimiento de PC/Laptops',
    description: 'Diagnóstico, limpieza, formateo, respaldo e instalación de software y mantenimiento preventivo, con un reporte claro de lo que se hizo.',
  },
  {
    icon: HiOutlineCpuChip,
    title: 'Armado de PCs a la Medida',
    description: 'Equipos personalizados para oficina, escuela o gaming, según tus necesidades y presupuesto.',
  },
  {
    icon: HiOutlineVideoCamera,
    title: 'Instalación de Cámaras de Seguridad',
    description: 'Instalación y configuración de sistemas CCTV IP o analógicos, con monitoreo desde tu celular.',
  },
  {
    icon: HiOutlineWifi,
    title: 'Instalación de Red Mesh (WiFi)',
    description: 'Diseño e instalación de redes mesh para mejorar la cobertura y la estabilidad en casa u oficina.',
  },
  {
    icon: HiOutlineHomeModern,
    title: 'Domótica e IoT',
    description: 'Automatización de hogares y negocios: focos, contactos, sensores y rutinas controladas desde tu celular.',
  },
  {
    icon: HiOutlineBolt,
    title: 'Electricista Doméstico',
    description:
      'Instalación y reparación de contactos, apagadores, lámparas y ventiladores de techo; cableado, centros de carga, pastillas termomagnéticas y detección de fallas eléctricas en casa.',
  },
  {
    icon: HiOutlineTableCells,
    title: 'Excel Avanzado y Automatización',
    description: 'Hojas de Excel con fórmulas avanzadas, tablas dinámicas, formatos y reportes que reducen la captura manual y los errores.',
  },
  {
    icon: HiOutlinePaintBrush,
    title: 'Diseño de Material Gráfico',
    description: 'Presentaciones, flyers, banners y edición de fotos o video para difusión y redes sociales.',
  },
]
