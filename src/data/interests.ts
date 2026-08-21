/**
 * "Intereses" and "Hobbies" grids. Both use the same `InterestItem`
 * shape — push a new `{ icon, title, description }` to either array to
 * add an entry.
 */
import type { InterestItem } from '../types'
import {
  HiOutlineSparkles,
  HiOutlinePuzzlePiece,
  HiOutlineCpuChip,
  HiOutlineMusicalNote,
  HiOutlineBolt,
} from 'react-icons/hi2'
import { GiJoystick, GiTv, GiWeightLiftingUp, GiCoffeeCup } from 'react-icons/gi'
import { HiOutlineBeaker } from 'react-icons/hi2'
import { FaHeadphones } from 'react-icons/fa'

export const interests: InterestItem[] = [
  { icon: HiOutlineSparkles, title: 'Anime', description: 'Historias que inspiran y enseñan.' },
  { icon: HiOutlinePuzzlePiece, title: 'Videojuegos', description: 'Estrategia, aventura y RPG.' },
  { icon: HiOutlineCpuChip, title: 'Tecnología', description: 'Innovación y aprendizaje constante.' },
  { icon: HiOutlineMusicalNote, title: 'Música', description: 'Acompaña cada línea de código.' },
  {
    icon: HiOutlineBolt,
    title: 'Domótica y Electricidad',
    description: 'Automatizar y entender lo que pasa detrás de cada instalación.',
  },
]

export const hobbies: InterestItem[] = [
  { icon: GiJoystick, title: 'Jugar videojuegos', description: 'Estrategia, aventura y RPG.' },
  { icon: GiTv, title: 'Ver anime', description: 'Acción, ciencia ficción.' },
  { icon: GiWeightLiftingUp, title: 'Entrenamiento', description: 'Disciplina y constancia.' },
  { icon: FaHeadphones, title: 'Escuchar música', description: 'Para concentrarme.' },
  { icon: HiOutlineBeaker, title: 'Explorar tecnología', description: 'Nuevas herramientas.' },
  { icon: GiCoffeeCup, title: 'Tomar café', description: 'Mi combustible.' },
]
