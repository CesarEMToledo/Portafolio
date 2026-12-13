import { useEffect, useRef, useState, type ReactNode } from 'react'
import { SiGmail } from 'react-icons/si'
import { HiOutlineEnvelope, HiOutlineClipboardDocument, HiOutlineCheck } from 'react-icons/hi2'
import { PiMicrosoftOutlookLogo } from 'react-icons/pi'

/**
 * Botón de correo con menú de opciones. Un `mailto:` solo funciona si el
 * equipo tiene configurada una app de correo (en muchas PCs con Windows
 * no la hay y el clic "no hace nada"), así que aquí se ofrece abrir
 * Gmail u Outlook en el navegador, la app de correo, o copiar la dirección.
 */
export default function EmailMenu({
  email,
  className,
  label,
  children,
  align = 'left',
  direction = 'down',
}: {
  email: string
  className?: string
  label?: string
  children: ReactNode
  align?: 'left' | 'right'
  /** 'up' abre el menú hacia arriba (útil si el contenedor recorta lo de abajo). */
  direction?: 'up' | 'down'
}) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const to = encodeURIComponent(email)
  const options = [
    { label: 'Escribir con Gmail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}`, icon: SiGmail, external: true },
    { label: 'Escribir con Outlook', href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}`, icon: PiMicrosoftOutlookLogo, external: true },
    { label: 'Abrir mi app de correo', href: `mailto:${email}`, icon: HiOutlineEnvelope, external: false },
  ]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const t = document.createElement('textarea')
      t.value = email
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div ref={ref} className="relative inline-flex">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={className}
      >
        {children}
      </button>
      {open ? (
        <div
          role="menu"
          className={`absolute z-50 w-64 ${direction === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'} rounded-xl border border-white/10 bg-slate-900/95 p-1.5 shadow-xl backdrop-blur ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          <p className="px-3 pt-1.5 pb-2 text-xs text-slate-400 break-all">{email}</p>
          {options.map(({ label: l, href, icon: Icon, external }) => (
            <a
              key={l}
              role="menuitem"
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-100 hover:bg-white/10"
            >
              <Icon className="h-4 w-4 text-brand-300" aria-hidden /> {l}
            </a>
          ))}
          <button
            type="button"
            role="menuitem"
            onClick={copy}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-slate-100 hover:bg-white/10"
          >
            {copied ? (
              <HiOutlineCheck className="h-4 w-4 text-emerald-400" aria-hidden />
            ) : (
              <HiOutlineClipboardDocument className="h-4 w-4 text-brand-300" aria-hidden />
            )}
            {copied ? '¡Correo copiado!' : 'Copiar correo'}
          </button>
        </div>
      ) : null}
    </div>
  )
}
