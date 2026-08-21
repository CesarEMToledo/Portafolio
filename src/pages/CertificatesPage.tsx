import { useMemo, useState } from 'react'
import { HiOutlineDocumentCheck, HiOutlinePlus } from 'react-icons/hi2'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import Card from '../components/ui/Card'
import Tabs from '../components/ui/Tabs'
import Reveal from '../components/ui/Reveal'
import Modal from '../components/ui/Modal'
import CertificateCard from '../components/ui/CertificateCard'
import { certificateCategories, certificates } from '../data/certificates'
import { getDrivePreviewUrl } from '../lib/googleDrive'
import type { Certificate } from '../types'

/**
 * "Ver todos los certificados" page (`/certificados`) — the full
 * category-tabbed grid that used to live directly in the homepage
 * section. The homepage's `Certificates.tsx` now only shows a capped
 * preview with a link here; this page has no cap, same as
 * `ProjectsPage.tsx` is to the homepage's `Projects.tsx` teaser.
 */
export default function CertificatesPage() {
  const [activeCategory, setActiveCategory] = useState(certificateCategories[0]?.id ?? '')
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null)

  const visibleCertificates = useMemo(
    () => certificates.filter((cert) => cert.categoryId === activeCategory),
    [activeCategory],
  )

  const previewUrl = previewCert?.fileUrl ? getDrivePreviewUrl(previewCert.fileUrl) : null

  return (
    <section className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading icon={HiOutlineDocumentCheck} eyebrow="Certificados" title="Todos los certificados" />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mb-6 lg:mb-8">
            <Tabs tabs={certificateCategories} activeId={activeCategory} onChange={setActiveCategory} />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
          {visibleCertificates.map((cert, i) => (
            <Reveal key={cert.id} index={i}>
              <CertificateCard cert={cert} onPreview={setPreviewCert} />
            </Reveal>
          ))}

          {/* Always-visible affordance hinting new certificates can be added. */}
          <Reveal index={visibleCertificates.length}>
            <Card className="flex flex-col items-center justify-center text-center border-dashed h-full">
              <HiOutlinePlus className="h-6 w-6 lg:h-8 lg:w-8 text-brand-400" aria-hidden />
              <p className="mt-2 text-xs lg:text-sm text-slate-400">Más certificados próximamente</p>
            </Card>
          </Reveal>

          {visibleCertificates.length === 0 ? (
            <p className="col-span-full text-sm lg:text-base text-slate-500">
              Aún no hay certificados en esta categoría.
            </p>
          ) : null}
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
