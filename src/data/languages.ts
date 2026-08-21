/**
 * Idiomas — spoken languages, shown as a card inside "Experiencia,
 * Educación y Habilidades" (`Experience.tsx`), in the education
 * column right below "Educación". Whether this card shows at all is
 * controlled separately by `featureFlags.languagesSection` in
 * `src/data/siteConfig.ts` — this file only holds the content.
 *
 * To add a language: add `{ name: '...', level: '...' }` to the array
 * below. `level` is free text, so it can be a CEFR level ("A1"–"C2")
 * or something else entirely like "Nativo" — write it exactly as it
 * should appear on the badge.
 */
import type { Language } from '../types'

export const languages: Language[] = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'B2' },
]
