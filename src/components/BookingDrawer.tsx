import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { VENUE_ZONES } from '../data/venue'

interface BookingDrawerProps {
  open: boolean
  onClose: () => void
  initialNote?: string
  selectedZones: string[]
  guests: number
  dayType: 'weekday' | 'weekend'
}

const SLOTS = ['12:00', '14:00', '16:30', '18:30', '20:30']

export function BookingDrawer({
  open,
  onClose,
  initialNote = '',
  selectedZones,
  guests,
  dayType,
}: BookingDrawerProps) {
  const prefersReduced = useReducedMotion()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [slot, setSlot] = useState(SLOTS[1])
  const [note, setNote] = useState(initialNote)
  const [error, setError] = useState('')
  const [refCode, setRefCode] = useState<string | null>(null)

  useEffect(() => { setNote(initialNote) }, [initialNote, open])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const selectedNames = VENUE_ZONES.filter((z) => selectedZones.includes(z.id)).map((z) => z.shortLabel)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return setError('Enter your name to hold a spot.')
    if (!email.includes('@')) return setError('Enter a valid email address.')
    setError('')
    setRefCode(`GL-${Math.floor(1000 + Math.random() * 9000)}`)
  }

  const closeAll = () => {
    setRefCode(null)
    setError('')
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end p-2 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAll}
            className="fixed inset-0 bg-[#16221F]/28 backdrop-blur-sm"
          />
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { x: '104%' }}
            animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '104%' }}
            transition={{ duration: 0.36, ease: [0.32, 0.72, 0, 1] }}
            className="liquid-glass-strong relative z-10 flex h-full w-full max-w-[440px] flex-col overflow-y-auto overscroll-contain rounded-[28px] p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/70 pb-4">
              <div>
                <h2 id="drawer-title" className="font-display text-[22px] font-bold tracking-[-0.03em] text-[#16221F]">
                  Reserve at GO.Land
                </h2>
                <p className="mt-1 text-[13.5px] text-[#435550]">Hold now, pay at arrival desk.</p>
              </div>
              <button
                type="button"
                aria-label="Close booking panel"
                onClick={closeAll}
                className="press-tactile liquid-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[#16221F]"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {refCode ? (
              <div className="my-auto py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1F5B48] text-[#F4F7F6]">
                  <Check size={24} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-[24px] font-bold text-[#16221F]">Request received</h3>
                <p className="mt-2 text-[14.5px] text-[#435550]">Demo hold saved for <strong>{name}</strong>.</p>
                <p className="font-mono-data mt-3 inline-block rounded-full border border-white/90 bg-white/75 px-4 py-1.5 text-[15px] text-[#1F5B48]">{refCode}</p>
                <button type="button" onClick={closeAll} className="press-tactile mt-7 w-full rounded-full bg-[#1F5B48] px-6 py-3 text-[14.5px] font-semibold text-[#F4F7F6]">
                  Back to GO.Land
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-5 flex flex-1 flex-col gap-4" noValidate>
                <div className="rounded-2xl border border-white/80 bg-white/50 p-4">
                  <p className="text-[12px] text-[#52655F]">Current pass</p>
                  <p className="mt-0.5 font-display text-[15px] font-bold text-[#16221F]">
                    {selectedNames.length ? selectedNames.join(' · ') : 'General visit'}
                  </p>
                  <p className="text-[13px] capitalize text-[#435550]">{guests} {guests === 1 ? 'guest' : 'guests'} · {dayType}</p>
                </div>

                <div>
                  <label htmlFor="glass-name" className="block text-[13px] font-semibold text-[#16221F]">Name</label>
                  <input id="glass-name" type="text" autoComplete="name" placeholder="Noam Levi…" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl border border-white/90 bg-white/70 px-4 py-2.5 text-[15px] text-[#16221F] focus-visible:outline-2 focus-visible:outline-[#1F5B48]" />
                </div>

                <div>
                  <label htmlFor="glass-email" className="block text-[13px] font-semibold text-[#16221F]">Email</label>
                  <input id="glass-email" type="email" spellCheck={false} autoComplete="email" placeholder="you@example.com…" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-white/90 bg-white/70 px-4 py-2.5 text-[15px] text-[#16221F] focus-visible:outline-2 focus-visible:outline-[#1F5B48]" />
                </div>

                <div>
                  <span className="block text-[13px] font-semibold text-[#16221F]">Arrival window</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SLOTS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSlot(t)}
                        className={slot === t
                          ? 'press-tactile font-mono-data rounded-full bg-[#1F5B48] px-3.5 py-1.5 text-[13px] text-[#F4F7F6]'
                          : 'press-tactile liquid-pill font-mono-data rounded-full px-3.5 py-1.5 text-[13px] text-[#16221F]'}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="glass-note" className="block text-[13px] font-semibold text-[#16221F]">Notes</label>
                  <textarea id="glass-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Birthday table, bumpers…" className="mt-1 w-full resize-none rounded-xl border border-white/90 bg-white/70 px-4 py-2.5 text-[14px] text-[#16221F] focus-visible:outline-2 focus-visible:outline-[#1F5B48]" />
                </div>

                {error && <p role="alert" className="rounded-xl bg-[#FDECE4] px-3 py-2 text-[13px] font-medium text-[#8B3A1D]">{error}</p>}

                <button type="submit" className="press-tactile mt-auto w-full rounded-full bg-[#1F5B48] px-6 py-3.5 text-[15px] font-semibold text-[#F4F7F6] hover:bg-[#174637]">
                  Hold Reservation
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
