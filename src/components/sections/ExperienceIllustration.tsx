/**
 * Small decorative illustration for the "Experiencia y Educación"
 * section — the empty night workspace scene at
 * `public/images/experience-workspace.jpg`, matching the photo used
 * in that spot in the reference design.
 *
 * Renders as `h-full` + `object-cover` (not the image's natural
 * aspect ratio) because it's placed side-by-side with a caption card
 * in `Experience.tsx` — the two need to match height exactly, so the
 * image fills whatever height that row ends up being instead of
 * leaving a gap under a shorter, natural-ratio image.
 */
export default function ExperienceIllustration() {
  return (
    <div className="relative h-full min-h-[220px] rounded-2xl overflow-hidden border border-surface-border">
      <img
        src="/images/experience-workspace.jpg"
        alt="Escritorio nocturno con vista a la ciudad, ambientado en neón violeta"
        className="h-full w-full object-cover block"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface-200/50 to-transparent pointer-events-none" />
    </div>
  )
}
