import { useState } from 'react'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2'
import type { ProjectGalleryItem } from '../../types'

/**
 * Small, dependency-free image carousel used for a project's photo
 * gallery on its detail page. Pass `items` (image + optional caption)
 * from `Project.gallery` — no other configuration needed.
 */
export default function Carousel({ items }: { items: ProjectGalleryItem[] }) {
  const [index, setIndex] = useState(0)

  if (items.length === 0) return null

  const go = (delta: number) => {
    setIndex((i) => (i + delta + items.length) % items.length)
  }

  const current = items[index]

  return (
    <div>
      <div className="relative rounded-2xl overflow-hidden border border-surface-border bg-surface-200">
        {/* `object-contain` (not `object-cover`) so the full screenshot
            is always visible instead of cropped/zoomed into a fixed
            box — a fixed height + `object-cover` looks fine for
            square-ish art but crops a wide website screenshot (~2:1+)
            down to an unreadable sliver. `aspect-video` keeps every
            slide the same frame size regardless of the photo's own
            ratio; `bg-surface-200` on the wrapper fills any leftover
            letterbox space so it blends into the card. */}
        <img
          src={current.image}
          alt={current.caption ?? `Foto ${index + 1} de ${items.length}`}
          className="w-full aspect-video object-contain"
        />

        {items.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface/80 border border-white/10 text-white hover:bg-surface transition-colors"
            >
              <HiChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Foto siguiente"
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface/80 border border-white/10 text-white hover:bg-surface transition-colors"
            >
              <HiChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </>
        ) : null}

        {current.caption ? (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pt-8 pb-3">
            <p className="text-sm text-white">{current.caption}</p>
          </div>
        ) : null}
      </div>

      {items.length > 1 ? (
        <div className="mt-3 flex items-center justify-center gap-1.5">
          {items.map((item, i) => (
            <button
              key={item.image + i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ir a la foto ${i + 1}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-6 bg-brand-400' : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}
