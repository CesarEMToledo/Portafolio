import { useState } from 'react'
import { HiOutlineEye, HiArrowUpRight } from 'react-icons/hi2'
import { FaFilePdf } from 'react-icons/fa'
import Card from './Card'
import Badge from './Badge'
import { getDrivePreviewUrl, getDriveThumbnailUrl } from '../../lib/googleDrive'
import type { Certificate } from '../../types'

/**
 * Small thumbnail at the top of a certificate card. If `fileUrl` is a
 * Google Drive link, this tries Drive's static thumbnail image first;
 * if that 404s (file not shared publicly yet, or not a Drive link at
 * all) it falls back to a generic PDF icon tile instead of a broken
 * image, so an unshared file never looks like a bug.
 */
function CertificateThumbnail({ cert }: { cert: Certificate }) {
  const thumbnailUrl = cert.image ?? (cert.fileUrl ? getDriveThumbnailUrl(cert.fileUrl) : null)
  const [failed, setFailed] = useState(false)

  if (thumbnailUrl && !failed) {
    return (
      <img
        src={thumbnailUrl}
        alt={`Vista previa de ${cert.title}`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="aspect-[4/3] w-full rounded-lg border border-white/10 bg-white object-contain"
      />
    )
  }

  return (
    <div className="flex aspect-[4/3] w-full items-center justify-center rounded-lg border border-white/10 bg-white/5">
      <FaFilePdf className="h-8 w-8 text-red-400 lg:h-10 lg:w-10" aria-hidden />
    </div>
  )
}

/**
 * One certificate card — shared by the homepage teaser
 * (`Certificates.tsx`) and the full listing (`/certificados`,
 * `CertificatesPage.tsx`) so both stay visually identical.
 *
 * `categoryLabel` is optional: the full listing already filters by
 * category via tabs, so showing the category again on every card
 * would be redundant there. The homepage teaser mixes certificates
 * from several categories in one grid (see `pickPreviewByCategory`),
 * so it passes a label to badge each card with where it belongs.
 */
export default function CertificateCard({
  cert,
  categoryLabel,
  onPreview,
}: {
  cert: Certificate
  categoryLabel?: string
  onPreview: (cert: Certificate) => void
}) {
  const canPreview = Boolean(cert.image || (cert.fileUrl && getDrivePreviewUrl(cert.fileUrl)))
  const isDrive = Boolean(cert.fileUrl && getDrivePreviewUrl(cert.fileUrl))
  const meta = [cert.date, cert.hours ? `${cert.hours} h` : null].filter(Boolean).join(' · ')

  return (
    <Card className="h-full flex flex-col">
      {/* Phones: thumbnail beside the text, so four cards don't fill four screens. */}
      <div className="flex gap-4 sm:block">
        <div className="w-28 flex-shrink-0 sm:w-auto">
          <CertificateThumbnail cert={cert} />
        </div>
        <div className="min-w-0">
          {categoryLabel ? (
            <div className="sm:mt-3 lg:mt-4">
              <Badge tone="brand">{categoryLabel}</Badge>
            </div>
          ) : null}

          <h3 className="mt-2 sm:mt-3 font-display text-sm lg:text-base font-semibold text-white line-clamp-2" title={cert.title}>
            {cert.title}
          </h3>
          <p className="text-xs lg:text-sm text-slate-400">{cert.issuer}</p>
          {cert.instructor ? (
            <p className="text-xs lg:text-sm text-slate-400">Impartido por {cert.instructor}</p>
          ) : null}
          {meta ? <p className="text-xs lg:text-sm text-slate-400">{meta}</p> : null}
        </div>
      </div>

      {cert.fileUrl ? (
        <div className="mt-auto pt-4 lg:pt-5 flex items-center gap-2">
          {canPreview ? (
            <>
              <button
                type="button"
                onClick={() => onPreview(cert)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-brand-500/40 bg-brand-500/10 px-3 py-2 text-xs font-semibold text-brand-200 transition-colors hover:bg-brand-500/20 lg:py-2.5 lg:text-sm"
              >
                <HiOutlineEye className="h-4 w-4" aria-hidden /> Vista previa
              </button>
              <a
                href={cert.fileUrl}
                target="_blank"
                rel="noreferrer"
                title={isDrive ? 'Abrir en Google Drive' : 'Abrir PDF'}
                aria-label={isDrive ? `Abrir ${cert.title} en Google Drive` : `Abrir el PDF de ${cert.title}`}
                className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white lg:h-10 lg:w-10"
              >
                <HiArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </>
          ) : (
            <a
              href={cert.fileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center rounded-lg border border-brand-500/40 bg-brand-500/10 px-3 py-2 text-xs font-semibold text-brand-200 transition-colors hover:bg-brand-500/20 lg:py-2.5 lg:text-sm"
            >
              Ver Certificado
            </a>
          )}
        </div>
      ) : null}
    </Card>
  )
}
