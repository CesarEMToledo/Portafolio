/**
 * Certificate categories (tabs) and certificate cards for the
 * "Certificados" section.
 *
 * To add a new category: push `{ id, label }` to `certificateCategories`.
 *
 * To add a certificate: push an object to `certificates` whose
 * `categoryId` matches one of those ids. For `fileUrl`, upload the
 * certificate PDF/image to Google Drive, right-click it → "Compartir"
 * → change access to "Cualquier persona con el enlace" → "Copiar
 * enlace", and paste that link here — the card's thumbnail and its
 * "Vista previa" viewer are both generated automatically from a Drive
 * link (see `src/lib/googleDrive.ts`), so nothing needs to be stored
 * in this repo. `instructor` is optional and only needed when whoever
 * actually taught the course isn't the same as `issuer` (the platform).
 *
 * ⚠️ The `fileUrl` values below are PLACEHOLDERS — "TU_ID_DE_ARCHIVO"
 * isn't a real Drive file id. Replace each one with your real Drive
 * share link; until then these cards fall back to the generic PDF
 * icon (the thumbnail/preview only work once a real link is there).
 */
import type { Certificate, CertificateCategory } from '../types'

export const certificateCategories: CertificateCategory[] = [
  { id: 'web', label: 'Desarrollo Web' },
  { id: 'db', label: 'Bases de Datos' },
  { id: 'redes', label: 'Redes' },
  { id: 'soporte', label: 'Soporte Técnico' },
  { id: 'domotica', label: 'Domótica e IoT' },
  { id: 'otros', label: 'Otros' },
]

export const certificates: Certificate[] = [
  {
    id: 'cert-react',
    title: 'React - De Cero a Experto',
    issuer: 'Udemy',
    instructor: '[Nombre del instructor]',
    categoryId: 'web',
    fileUrl: 'https://drive.google.com/file/d/TU_ID_DE_ARCHIVO_REACT/view?usp=sharing',
  },
  {
    id: 'cert-js',
    title: 'JavaScript Moderno',
    issuer: 'Udemy',
    categoryId: 'web',
    fileUrl: 'https://drive.google.com/file/d/TU_ID_DE_ARCHIVO_JS/view?usp=sharing',
  },
  {
    id: 'cert-ts',
    title: 'TypeScript Completo',
    issuer: 'Udemy',
    categoryId: 'web',
    fileUrl: 'https://drive.google.com/file/d/TU_ID_DE_ARCHIVO_TS/view?usp=sharing',
  },
  {
    id: 'cert-tailwind',
    title: 'Tailwind CSS Avanzado',
    issuer: 'Udemy',
    categoryId: 'web',
    fileUrl: 'https://drive.google.com/file/d/TU_ID_DE_ARCHIVO_TAILWIND/view?usp=sharing',
  },
]
