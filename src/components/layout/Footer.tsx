import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { HiOutlineEnvelope, HiOutlineMapPin, HiOutlineArrowDownTray } from 'react-icons/hi2'
import { FaLinkedin } from 'react-icons/fa'
import Container from '../ui/Container'
import Logo from '../ui/Logo'
import Reveal from '../ui/Reveal'
import EmailMenu from '../ui/EmailMenu'
import { profile, socialLinks } from '../../data/profile'

/**
 * Final call-to-action + footer with contact details, QR al portafolio
 * and copyright. Contact info comes from `src/data/profile.ts`.
 */
export default function Footer() {
  const qrTarget = profile.siteUrl || window.location.origin
  const [qrSvg, setQrSvg] = useState('')
  useEffect(() => {
    QRCode.toString(qrTarget, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' }).then(setQrSvg)
  }, [qrTarget])
  const year = new Date().getFullYear()
  const linkedin = socialLinks.find((s) => s.label === 'LinkedIn')

  return (
    <footer id="contacto" className="pt-16 lg:pt-20 xl:pt-24 pb-8 lg:pb-10 border-t border-white/5">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.3fr_1.1fr] gap-6 lg:gap-7 items-stretch">
          {/* Decorative rooftop-skyline shot, matching the reference footer's
              third visual beat. Swap `public/images/footer-rooftop.jpg` for
              your own artwork any time — the card just needs a min-height. */}
          <Reveal className="hidden lg:block">
            <div className="surface-card overflow-hidden p-0 min-h-[220px] xl:min-h-[260px] h-full">
              <img
                src="/images/footer-rooftop.jpg"
                alt="Silueta contemplando el horizonte de la ciudad al atardecer, ambientado en neón violeta"
                className="h-full w-full object-cover"
                style={{ objectPosition: '30% 40%' }}
              />
            </div>
          </Reveal>

          <Reveal index={1}>
            <div className="surface-card p-8 sm:p-10 lg:p-11 xl:p-12 flex flex-col justify-center h-full">
              <h2 className="font-display text-2xl lg:text-3xl xl:text-4xl font-bold text-white">
                ¿Tienes un proyecto en mente?
              </h2>
              <p className="mt-2 lg:mt-3 text-slate-400 lg:text-lg max-w-md">
                Estoy buscando nuevas oportunidades y con gusto platico sobre cómo puedo
                ayudar. Escríbeme o descarga mi CV.
              </p>
              <div className="mt-5 lg:mt-6 flex flex-wrap gap-3">
                <EmailMenu
                  email={profile.email}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 lg:px-6 lg:py-3.5 text-sm lg:text-base font-semibold text-white shadow-glow transition-all hover:opacity-90 hover:-translate-y-0.5"
                >
                  <HiOutlineEnvelope className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden /> Enviar Mensaje
                </EmailMenu>
                <a
                  href={profile.cvUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 lg:px-6 lg:py-3.5 text-sm lg:text-base font-semibold text-slate-100 transition-all hover:bg-white/10 hover:-translate-y-0.5"
                >
                  <HiOutlineArrowDownTray className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden /> Descargar CV (PDF)
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal index={2}>
            <div className="surface-card p-8 sm:p-10 lg:p-11 xl:p-12 flex items-center justify-between gap-6 h-full">
              <div className="space-y-2 lg:space-y-2.5 text-sm lg:text-base">
                <p className="font-semibold text-white mb-1 lg:text-lg">Contacto</p>
                <p className="flex items-center gap-2 text-slate-400">
                  <HiOutlineMapPin className="h-4 w-4 lg:h-5 lg:w-5 text-brand-300" aria-hidden /> {profile.location}
                </p>
                <p className="flex items-center gap-2 text-slate-400">
                  <HiOutlineEnvelope className="h-4 w-4 lg:h-5 lg:w-5 text-brand-300" aria-hidden /> {profile.email}
                </p>
                {linkedin ? (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-slate-400 hover:text-brand-300"
                  >
                    <FaLinkedin className="h-4 w-4 lg:h-5 lg:w-5 text-brand-300" aria-hidden />
                    linkedin.com/in/césar-emmanuel-medina-toledo
                  </a>
                ) : null}
              </div>

              {/* QR real hacia el portafolio (profile.siteUrl), el mismo del CV. */}
              {qrSvg ? (
                <a
                  href={qrTarget}
                  className="hidden sm:block h-24 w-24 lg:h-28 lg:w-28 flex-shrink-0 rounded-lg bg-white p-2 [&_svg]:h-full [&_svg]:w-full"
                  aria-label="Código QR del portafolio"
                  dangerouslySetInnerHTML={{ __html: qrSvg }}
                />
              ) : null}
            </div>
          </Reveal>
        </div>

        <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs lg:text-sm text-slate-500">
          <div className="flex items-center gap-3">
            <Logo />
            <p>
              <span aria-hidden>©</span> {year} {profile.firstName} {profile.lastName}. Todos los
              derechos reservados.
            </p>
          </div>
          <p>Hecho con 💜 y mucho código</p>
        </div>
      </Container>
    </footer>
  )
}
