import { getDrivePreviewUrl } from '../../lib/googleDrive'
import type { Certificate } from '../../types'

/**
 * Body of the "Vista previa" modal: Drive's own viewer for a Drive
 * link, otherwise the certificate's `image`. Shared by the homepage
 * teaser (`Certificates.tsx`) and the full listing (`CertificatesPage.tsx`).
 */
export default function CertificatePreview({ cert }: { cert: Certificate | null }) {
  if (!cert) return null
  const driveUrl = cert.fileUrl ? getDrivePreviewUrl(cert.fileUrl) : null

  if (driveUrl) {
    return (
      <div className="h-[65vh] w-full overflow-hidden rounded-xl border border-white/10 bg-white sm:h-[72vh]">
        <iframe src={driveUrl} title={`Vista previa de ${cert.title}`} className="h-full w-full" />
      </div>
    )
  }

  if (cert.image) {
    return (
      <div className="flex flex-col items-center gap-3">
        <img
          src={cert.image}
          alt={`Certificado: ${cert.title}`}
          className="max-h-[70vh] w-full rounded-xl border border-white/10 bg-white object-contain"
        />
        {cert.fileUrl ? (
          <a
            href={cert.fileUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-brand-300 hover:text-brand-200"
          >
            Abrir PDF original
          </a>
        ) : null}
      </div>
    )
  }

  return null
}
