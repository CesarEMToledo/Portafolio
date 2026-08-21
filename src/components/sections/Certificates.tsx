import { useMemo, useState } from 'react'
import { HiOutlineDocumentCheck, HiArrowUpRight, HiArrowRight } from 'react-icons/hi2'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import CertificateCard from '../ui/CertificateCard'
import NeonLinkButton from '../ui/NeonLinkButton'
import Reveal from '../ui/Reveal'
import Modal from '../ui/Modal'
import { certificateCategories, certificates } from '../../data/certificates'
import { getDrivePreviewUrl } from '../../lib/googleDrive'
import { pickPreviewByCategory } from '../../lib/previewSelection'
import type { Certificate } from '../../types'

/** How many certificates to show on the homepage teaser before pointing to "Ver todos los certificados". */
const PREVIEW_COUNT = 4

/**
 * "Certificados" homepage teaser. Rather than dumping every category's
 * worth of certificates here (which only gets worse as more are
 * added), it shows a capped, round-robin preview — a few from each
 * category via `pickPreviewByCategory`, badge-tagged with their
 * category since there are no filter tabs on this condensed view —
 * plus a "Ver todos los certificados" link to the full `/certificados`
 * listing (`CertificatesPage.tsx`), which keeps the original
 * tabs + full-grid experience.
 */
export default function Certificates() {
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null)

  const categoryLabelById = useMemo(
    () => new Map(certificateCategories.map((c) => [c.id, c.label])),
    [],
  )

  const visibleCertificates = useMemo(
    () => pickPreviewByCategory(certificates, (cert) => cert.categoryId, PREVIEW_COUNT),
    [],
  )

  const previewUrl = previewCert?.fileUrl ? getDrivePreviewUrl(previewCert.fileUrl) : null

  return (
    <section id="certificados" className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            icon={HiOutlineDocumentCheck}
            eyebrow="Certificados"
            action={
              <NeonLinkButton to="/certificados" className="hidden sm:inline-flex text-sm lg:text-base">
                Ver todos los certificados <HiArrowUpRight className="h-3.5 w-3.5 lg:h-4 lg:w-4" aria-hidden />
              </NeonLinkButton>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
          {visibleCertificates.map((cert, i) => (
            <Reveal key={cert.id} index={i}>
              <CertificateCard
                cert={cert}
                categoryLabel={categoryLabelById.get(cert.categoryId)}
                onPreview={setPreviewCert}
              />
            </Reveal>
          ))}

          {visibleCertificates.length === 0 ? (
            <p className="col-span-full text-sm lg:text-base text-slate-500">
              Aún no hay certificados agregados.
            </p>
          ) : null}
        </div>

        <div className="mt-8 lg:mt-10 flex sm:hidden justify-center">
          <NeonLinkButton to="/certificados" className="text-sm">
            Ver todos los certificados <HiArrowRight className="h-4 w-4" aria-hidden />
          </NeonLinkButton>
        </div>
      </Container>

      <Modal open={Boolean(previewCert)} onClose={() => setPreviewCert(null)} title={previewCert?.title}>
        {previewUrl ? (
          <div className="h-[65vh] w-full overflow-hidden rounded-xl border border-white/10 bg-white sm:h-[72vh]">
            <iframe src={previewUrl} title={`Vista previa de ${previewCert?.title}`} className="h-full w-full" />
          </div>
        ) : null}
      </Modal>
    </section>
  )
}
