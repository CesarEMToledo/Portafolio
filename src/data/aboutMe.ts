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
import {
  HiOutlineCake,
  HiOutlineLightBulb,
  HiOutlineMapPin,
  HiOutlineFlag,
} from 'react-icons/hi2'

export const aboutMe: AboutMeContent = {
  paragraphs: [
    'Desde que tengo memoria me ha gustado entender cómo funcionan las cosas, ya sea un circuito eléctrico, un proceso administrativo o una línea de código — y esa curiosidad es lo que más disfruto de mi trabajo: aprender algo nuevo que me ayude a resolver una tarea más rápido y mejor que la vez anterior. "Nunca se deja de aprender" no es solo una frase para mí, es la forma en la que intento acercarme a todo lo que hago.',
    'Me interesan particularmente la domótica y la electricidad — automatizar y entender lo que pasa detrás de cada instalación — y también me gusta estar al tanto de los problemas del presente, porque muchos de ellos son los que vamos a arrastrar al futuro si no se atienden a tiempo. Mi meta es sencilla: tener un trabajo estable que me permita vivir tranquilo mientras desarrollo cosas que realmente sean útiles para alguien más.',
  ],
  facts: [
    { icon: HiOutlineCake, label: 'Edad', value: '28 años' },
    { icon: HiOutlineMapPin, label: 'Origen', value: 'Ciudad Valles, SLP' },
    { icon: HiOutlineLightBulb, label: 'Mentalidad', value: 'Nunca se deja de aprender' },
    { icon: HiOutlineFlag, label: 'Meta', value: 'Un trabajo estable haciendo cosas útiles' },
  ],
}
