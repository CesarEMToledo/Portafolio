import type { IconType } from 'react-icons'

interface SectionHeadingProps {
  icon?: IconType
  eyebrow: string
  title?: string
  align?: 'left' | 'center'
  action?: React.ReactNode
}

/**
 * Shared heading used at the top of every section, e.g.
 * "🚀 PROYECTOS DESTACADOS". Pass `action` to render a link on the
 * right (e.g. "Ver todos los proyectos →") on larger screens.
 */
export default function SectionHeading({
  icon: Icon,
  eyebrow,
  title,
  align = 'left',
  action,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 mb-8 lg:mb-10 xl:mb-12 ${
        align === 'center' ? 'justify-center text-center' : ''
      }`}
    >
      <div>
        <p className="eyebrow lg:text-base 2xl:text-lg">
          {Icon ? <Icon className="h-4 w-4 lg:h-5 lg:w-5 2xl:h-6 2xl:w-6" aria-hidden /> : null}
          {eyebrow}
        </p>
        {title ? (
          <h2 className="mt-2 lg:mt-3 font-display text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] 2xl:text-6xl font-bold text-white">
            {title}
          </h2>
        ) : null}
      </div>
      {action}
    </div>
  )
}
