import { useEffect, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { MeshGrainBackground } from './components/MeshGrainBackground'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { TickerBand } from './components/TickerBand'
import { ArenaExplorer } from './components/ArenaExplorer'
import { ComparisonSlider } from './components/ComparisonSlider'
import { LodgeStory } from './components/LodgeStory'
import { PassBuilder } from './components/PassBuilder'
import { EventsSection } from './components/EventsSection'
import { VenueFaq } from './components/VenueFaq'
import { Footer } from './components/Footer'
import { BookingDrawer } from './components/BookingDrawer'

const SECTION_IDS = ['zones', 'compare', 'pass', 'events', 'faq']

export function App() {
  const [selectedZones, setSelectedZones] = useState<string[]>([
    'vr-arena',
    'saloon-laser',
    'bowling-bar',
  ])
  const [guests, setGuests] = useState(6)
  const [dayType, setDayType] = useState<'weekday' | 'weekend'>('weekend')
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingNote, setBookingNote] = useState('')
  const [activeSection, setActiveSection] = useState('zones')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 240, damping: 32, restDelta: 0.001 })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const toggleZone = (id: string) => {
    setSelectedZones((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const openBooking = (note = '') => {
    setBookingNote(note)
    setBookingOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#16221F]">
        <MeshGrainBackground />

        <div className="relative z-10">
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="fixed inset-x-0 top-0 z-50 h-[3px] bg-gradient-to-r from-[#6EB596] via-[#8AC4E0] to-[#F0AE62]"
        />

        <Navbar onOpenBooking={() => openBooking()} activeSection={activeSection} />

        <main id="main-content">
          <HeroSection
            onOpenBooking={() => openBooking()}
            onJumpToPass={() => document.getElementById('pass')?.scrollIntoView({ behavior: 'smooth' })}
          />
          <TickerBand />
          <ArenaExplorer selectedPassZones={selectedZones} onTogglePassZone={toggleZone} />
          <ComparisonSlider />
          <LodgeStory />
          <PassBuilder
            selectedZones={selectedZones}
            onToggleZone={toggleZone}
            guests={guests}
            onChangeGuests={setGuests}
            dayType={dayType}
            onChangeDayType={setDayType}
            onReservePass={() => openBooking('Custom Lodge Pass')}
          />
          <EventsSection onBookEvent={(label) => openBooking(`Interested in: ${label}`)} />
          <VenueFaq />
        </main>

        <Footer onOpenBooking={() => openBooking()} />

        <BookingDrawer
          open={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialNote={bookingNote}
          selectedZones={selectedZones}
          guests={guests}
          dayType={dayType}
        />
        </div>
      </div>
    </MotionConfig>
  )
}

export default App
