import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { profile, socialLinks } from '../data/profile'
import { experience, education, courses } from '../data/experience'
import { projects } from '../data/projects'
import { certificates } from '../data/certificates'
import { languages } from '../data/languages'
import { cvSkillGroups } from '../data/cv'

/**
 * CV en formato Harvard, armado en automático con los datos del
 * portafolio (ver `src/data/cv.ts`). Se puede ver en /cv, imprimir
 * desde el navegador, y `npm run cv` lo convierte en el PDF de
 * "Descargar CV".
 */

const titleCase = (s: string) =>
  s.toLowerCase().replace(/(^|\s)(\p{L})/gu, (_, sp: string, c: string) => sp + c.toUpperCase())

const dash = (s: string) => s.replace(/\s-\s/g, ' – ').replace('Actualidad', 'Presente')

const shortLink = (href: string) =>
  href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

const css = `
.cv-wrap { background: #e5e7eb; min-height: 100vh; padding: 24px 0 48px; }
.cv-tools { max-width: 8.5in; margin: 0 auto 12px; display: flex; gap: 8px; justify-content: flex-end; font-family: system-ui, sans-serif; }
.cv-tools a, .cv-tools button { background: #111827; color: #fff; border-radius: 8px; padding: 8px 14px; font-size: 14px; }
.cv { background: #fff; color: #000; width: 8.5in; margin: 0 auto; padding: 0.5in 0.6in; box-shadow: 0 6px 30px rgba(0,0,0,.15);
  font-family: "Liberation Serif", "Times New Roman", Times, serif; font-size: 10.2pt; line-height: 1.25; }
.cv a { color: #000; text-decoration: none; }
.cv header { display: flex; align-items: center; justify-content: space-between; gap: 14px; }
.cv .head-text { flex: 1; text-align: center; }
.cv h1 { font-size: 20pt; font-weight: 700; margin: 0 0 4px; }
.cv header p { margin: 1px 0; font-size: 9.6pt; }
.cv .sep { margin: 0 9px; color: #555; }
.cv .qr { display: flex; flex-direction: column; align-items: center; width: 82px; }
.cv .qr svg { width: 74px; height: 74px; }
.cv .qr span { font-size: 6.8pt; text-align: center; line-height: 1.1; margin-top: 3px; }
.cv h2 { font-size: 11.5pt; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; border-bottom: 1px solid #000; margin: 10px 0 4px; padding-bottom: 2px; break-after: avoid; }
.cv p { margin: 3px 0; }
.cv .perfil { text-align: justify; }
.cv .entry { margin-bottom: 7px; }
.cv .row { display: flex; justify-content: space-between; break-inside: avoid; }
.cv .role { font-style: italic; }
.cv ul { list-style: disc; margin: 2px 0 0; padding-left: 18px; }
.cv li { margin: 1px 0; break-inside: avoid; }
.cv .proj { margin-bottom: 5px; break-inside: avoid; }
.cv .nota { font-style: italic; font-size: 9.5pt; }
.cv .cierre { display: flex; align-items: center; gap: 14px; margin-top: 10px; border: 1px solid #000; padding: 8px 12px; break-inside: avoid; }
.cv .cierre svg { width: 84px; height: 84px; display: block; }
@page { size: Letter; margin: 0.5in 0.6in; }
@media print {
  html, body { background: #fff !important; }
  .cv-wrap { background: #fff; padding: 0; }
  .cv-tools { display: none; }
  .cv { width: auto; padding: 0; box-shadow: none; }
}
`

export default function CvPage() {
  const [qrSvg, setQrSvg] = useState('')
  const params = new URLSearchParams(window.location.search)
  // Sin dirección pública configurada y abriendo desde la propia PC
  // (localhost), no hay a dónde mandar el QR: se oculta.
  const isLocal = /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)
  const qrUrl = params.get('qr') || profile.siteUrl || (isLocal ? '' : window.location.origin)

  useEffect(() => {
    document.title = `CV — ${titleCase(`${profile.firstName} ${profile.lastName}`)}`
    if (qrUrl) QRCode.toString(qrUrl, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' }).then(setQrSvg)
  }, [qrUrl])
  const ready = !qrUrl || Boolean(qrSvg)

  const name = titleCase(`${profile.firstName} ${profile.lastName}`)
  const linkedin = socialLinks.find((s) => s.label === 'LinkedIn')
  const github = socialLinks.find((s) => s.label === 'GitHub')
  const cvProjects = projects.filter((p) => p.cvOrder).sort((a, b) => (a.cvOrder ?? 0) - (b.cvOrder ?? 0))
  const cvCerts = certificates.filter((c) => c.inCv)

  return (
    <div className="cv-wrap">
      <style>{css}</style>
      <div className="cv-tools">
        <button type="button" onClick={() => window.print()}>Imprimir</button>
        <a href={profile.cvUrl} download>Descargar PDF</a>
      </div>
      <article className="cv" data-cv-ready={ready ? 'true' : undefined} data-qr-url={qrUrl}>
        <header>
          <div className="head-text">
            <h1>{name}</h1>
            <p>
              {profile.location}
              <span className="sep">|</span>
              {profile.email}
              {profile.phone ? (
                <>
                  <span className="sep">|</span>
                  {profile.phone}
                </>
              ) : null}
            </p>
            <p>
              {linkedin ? <a href={linkedin.href}>LinkedIn: {name.split(' ').slice(0, 1).concat(name.split(' ').slice(-2)).join(' ')}</a> : null}
              {linkedin && github ? <span className="sep">|</span> : null}
              {github ? <a href={github.href}>GitHub: {shortLink(github.href).split('/').pop()}</a> : null}
            </p>
          </div>
          {qrUrl ? (
            <a className="qr" href={qrUrl}>
              <span dangerouslySetInnerHTML={{ __html: qrSvg }} style={{ width: 74, height: 74, margin: 0 }} />
              <span>Escanea para ver mi portafolio</span>
            </a>
          ) : null}
        </header>

        <h2>Perfil</h2>
        <p className="perfil">{profile.summary}</p>

        <h2>Experiencia</h2>
        {experience.map((e) => (
          <div className="entry" key={e.id}>
            <div className="row">
              <b>
                {e.organization}
                {e.location ? ` — ${e.location}` : ''}
              </b>
              <span>{dash(e.period)}</span>
            </div>
            <div className="role">{e.role}</div>
            <ul>
              {(e.cvBullets ?? e.bullets).map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}

        <h2>Educación</h2>
        {education.map((ed) => (
          <div className="entry" key={ed.id}>
            <div className="row">
              <b>{ed.institution}</b>
              <span>{dash(ed.period)}</span>
            </div>
            <div className="role">{ed.degree}</div>
            {ed.credential || ed.license ? (
              <div>
                {ed.credential}
                {ed.credential && ed.license ? '. ' : null}
                {ed.license ? (
                  <a href={ed.license.verifyUrl}>
                    Cédula profesional {ed.license.number} (consulta: {shortLink(ed.license.verifyUrl)})
                  </a>
                ) : null}
              </div>
            ) : null}
            {courses.length ? (
              <div>
                <b>Materias de interés:</b> {courses.map((c) => c.title).join(', ')}.
              </div>
            ) : null}
          </div>
        ))}

        <h2>Proyectos</h2>
        {cvProjects.map((p) => (
          <div className="proj" key={p.id}>
            <b>
              {p.cvTitle ?? p.title.replace(/\s*\(.*\)$/, '')}
              {p.status ? ` (${p.status.toLowerCase()})` : ''}
            </b>{' '}
            <i>— {(p.cvTech ?? p.tags.slice(0, 3)).join(', ')}</i>
            <div>{p.cvSummary ?? p.description}</div>
          </div>
        ))}

        <h2>Habilidades técnicas</h2>
        {cvSkillGroups.map((g) => (
          <p key={g.label}>
            <b>{g.label}:</b> {g.items.join(', ')}.
          </p>
        ))}

        {cvCerts.length ? (
          <>
            <h2>Certificaciones (selección)</h2>
            <ul>
              {cvCerts.map((c) => (
                <li key={c.id}>
                  {c.title} — {c.issuer}
                  {c.date ? `, ${c.date.split(' ').pop()}` : ''}
                  {c.hours ? ` (${c.hours} h)` : ''}
                </li>
              ))}
            </ul>
            <p className="nota">
              {certificates.length} certificados en total; todos se pueden consultar en el portafolio.
            </p>
          </>
        ) : null}

        <h2>Idiomas</h2>
        <p>
          {languages.map((l, i) => (
            <span key={l.name}>
              {i > 0 ? <span className="sep">|</span> : null}
              <b>{l.name}:</b> {l.level.toLowerCase() === 'nativo' ? 'nativo' : l.level}
            </span>
          ))}
        </p>

        {qrUrl ? (
          <div className="cierre">
            <a href={qrUrl} dangerouslySetInnerHTML={{ __html: qrSvg }} />
            <div>
              <b>Conoce mi trabajo</b>
              <br />
              Escanea el código para ver capturas de mis proyectos, mis certificados y más detalle de mi experiencia.
            </div>
          </div>
        ) : null}
      </article>
    </div>
  )
}
