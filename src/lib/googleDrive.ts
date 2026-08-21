/**
 * Helpers for turning a Google Drive "share" link into the special
 * URLs Drive exposes for embedding a file, so a `Certificate.fileUrl`
 * (see `src/types/index.ts`) can drive both a card thumbnail and an
 * in-page preview without downloading/storing the file in this repo.
 *
 * How to get a link that works here: in Drive, right-click the file →
 * "Compartir" → "Cambiar a cualquier persona con el enlace" (so it's
 * viewable without being signed in) → "Copiar enlace". Paste that
 * whole link as `fileUrl` — these helpers extract the file id from it
 * regardless of which of Drive's link formats it's in.
 */

/**
 * Pulls the file id out of a Drive URL, e.g.
 * "https://drive.google.com/file/d/1AbCdEfGhIJ/view?usp=sharing" or
 * "https://drive.google.com/open?id=1AbCdEfGhIJ" → "1AbCdEfGhIJ".
 * Returns null for anything that isn't a recognizable Drive link (a
 * local /public path, a different host, etc.) so callers can fall
 * back to treating `fileUrl` as a plain link instead.
 */
export function extractDriveFileId(url: string): string | null {
  const fileSegmentMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
  if (fileSegmentMatch) return fileSegmentMatch[1]

  const idParamMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/)
  if (idParamMatch) return idParamMatch[1]

  return null
}

/**
 * Drive's own document viewer, embeddable in an <iframe> — this is
 * the "vista previa" shown in the certificate modal. Returns null if
 * `url` isn't a Drive link.
 */
export function getDrivePreviewUrl(url: string): string | null {
  const id = extractDriveFileId(url)
  return id ? `https://drive.google.com/file/d/${id}/preview` : null
}

/**
 * A static thumbnail image of the file, for the small preview shown
 * directly on a certificate card (cheap to load — no iframe). Only
 * renders correctly once the file's sharing is set to "Anyone with
 * the link"; `CertificateThumbnail` in `Certificates.tsx` falls back
 * to a generic document icon via the image's `onError` if it 404s.
 */
export function getDriveThumbnailUrl(url: string, widthPx = 480): string | null {
  const id = extractDriveFileId(url)
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w${widthPx}` : null
}
