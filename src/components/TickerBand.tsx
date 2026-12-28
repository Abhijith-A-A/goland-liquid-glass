import { useReducedMotion } from 'framer-motion'

const ITEMS = [
  'Free-Roam VR Arena',
  'Two-Story Saloon Laser Tag',
  'Daylight Maple Bowling',
  'Stone Courtyard Maze',
  'Upstairs Event Mezzanine',
  'Craft Bar & Kitchen',
]

export function TickerBand() {
  const prefersReduced = useReducedMotion()

  const content = (
    <>
      {ITEMS.map((item, idx) => (
        <span
          key={`${item}-${idx}`}
          className="flex items-center gap-6 px-6 font-display text-[14.5px] font-semibold tracking-[-0.01em] text-[#16221F]"
        >
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-gradient-to-br from-[#6EB596] to-[#F0AE62]"
          />
        </span>
      ))}
    </>
  )

  return (
    <div
      aria-label="Venue highlights"
      className="liquid-glass relative overflow-hidden border-x-0 py-3.5"
    >
      {prefersReduced ? (
        <div className="flex flex-wrap justify-center gap-y-2">{content}</div>
      ) : (
        <div className="marquee-track">
          <div className="flex items-center">{content}</div>
          <div className="flex items-center" aria-hidden="true">
            {content}
          </div>
        </div>
      )}
    </div>
  )
}
