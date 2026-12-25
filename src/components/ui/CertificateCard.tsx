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
        className="h-28 w-full rounded-lg border border-white/10 bg-white/5 object-cover lg:h-32 transition-transform duration-500 group-hover:scale-105"
      />
    )
  }

  return (
    <div className="flex h-28 w-full items-center justify-center rounded-lg border border-white/10 bg-white/5 lg:h-32">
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
    <Card className="h-full flex flex-col group">
      <div className="relative">
        <CertificateThumbnail cert={cert} />
        {categoryLabel ? (
          <span className="absolute top-2 left-2">
            <span className="inline-flex rounded-md bg-surface/90"><Badge tone="brand">{categoryLabel}</Badge></span>
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 lg:mt-4 font-display text-sm lg:text-base font-semibold text-white line-clamp-2" title={cert.title}>
        {cert.title}
      </h3>
      <p className="text-xs lg:text-sm text-slate-400">{cert.issuer}</p>
      {cert.instructor ? (
        <p className="text-xs lg:text-sm text-slate-500">Impartido por {cert.instructor}</p>
      ) : null}
      {meta ? <p className="text-xs lg:text-sm text-slate-500">{meta}</p> : null}

      {cert.fileUrl ? (
        <div className="mt-auto pt-4 lg:pt-5 flex items-center gap-2">
          {canPreview ? (
            <>
              <button
                type="button"
                onClick={() => onPreview(cert)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-gradient px-3 py-2 text-xs font-semibold text-white transition-all hover:opacity-90 hover:shadow-glow-sm lg:py-2.5 lg:text-sm"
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
              className="inline-flex w-full items-center justify-center rounded-lg bg-brand-gradient px-3 py-2 text-xs font-semibold text-white transition-all hover:opacity-90 hover:shadow-glow-sm lg:py-2.5 lg:text-sm"
            >
              Ver Certificado
            </a>
          )}
        </div>
      ) : null}
    </Card>
  )
}
