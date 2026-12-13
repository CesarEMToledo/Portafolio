/**
 * Copia de la sección narrativa "Sobre mí" (edad, mentalidad,
 * historia). `paragraphs` y `facts` ya tienen el contenido real de
 * César — edítalos aquí directamente si algo cambia.
 *
 * `facts` es una lista libre: agrega, quita o reordena chips (por
 * ejemplo "Edad", "Mentalidad", "Origen", "Meta profesional") sin
 * tocar el componente.
 */
import type { AboutMeContent } from '../types'
import { profile } from './profile'
import {
  HiOutlineCake,
  HiOutlineLightBulb,
  HiOutlineMapPin,
  HiOutlineFlag,
} from 'react-icons/hi2'

export const aboutMe: AboutMeContent = {
  paragraphs: [
    // El primer párrafo es tu presentación (profile.summary); es el mismo
    // texto que sale como "Perfil" en el CV.
    profile.summary,
    'Me interesan particularmente la domótica y la electricidad — automatizar y entender lo que pasa detrás de cada instalación —, y hoy trabajo también con redes mesh y cámaras de seguridad mientras sigo aprendiendo un área nueva: la instalación y el mantenimiento de aires acondicionados. También me gusta estar al tanto de los problemas del presente, porque muchos de ellos son los que vamos a arrastrar al futuro si no se atienden a tiempo. Mi meta es sencilla: tener un trabajo estable que me permita vivir tranquilo mientras desarrollo cosas que realmente sean útiles para alguien más.',
  ],
  facts: [
    { icon: HiOutlineCake, label: 'Edad', value: '28 años' },
    { icon: HiOutlineMapPin, label: 'Origen', value: 'Ciudad Valles, SLP' },
    { icon: HiOutlineLightBulb, label: 'Mentalidad', value: 'Nunca se deja de aprender' },
    { icon: HiOutlineFlag, label: 'Meta', value: 'Un trabajo estable haciendo cosas útiles' },
  ],
}
