import { VENUE_META } from '../data/venue'
import { LiquidGlass } from './LiquidGlass'

export function Footer({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <footer className="px-4 pb-6 pt-8 sm:px-6 sm:pb-10">
      <LiquidGlass strong radiusClass="rounded-[30px]" className="mx-auto max-w-[1280px] p-8 sm:p-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <span translate="no" className="font-display text-[28px] font-bold tracking-[-0.04em] text-[#16221F]">
              GO.Land
            </span>
            <p className="mt-2.5 max-w-[40ch] text-[15px] leading-[1.6] text-[#435550]">
              VR Arena, two-story Western Saloon Laser Tag, daylight bowling, and
              upstairs mezzanine celebrations.
            </p>
            <button
              type="button"
              onClick={onOpenBooking}
              className="press-tactile mt-5 rounded-full bg-[#1F5B48] px-5 py-2.5 text-[14px] font-semibold text-[#F4F7F6] hover:bg-[#174637]"
            >
              Reserve a Session
            </button>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-[14px] font-bold text-[#16221F]">Explore</h3>
            <ul className="mt-3 space-y-2 text-[14px] text-[#435550]">
              <li><a href="#zones" className="hover:text-[#16221F]">Zones</a></li>
              <li><a href="#compare" className="hover:text-[#16221F]">Inside View</a></li>
              <li><a href="#pass" className="hover:text-[#16221F]">Build Pass</a></li>
              <li><a href="#events" className="hover:text-[#16221F]">Events</a></li>
              <li><a href="#faq" className="hover:text-[#16221F]">FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-[14px] font-bold text-[#16221F]">Contact</h3>
            <ul className="mt-3 space-y-2 text-[14px] text-[#435550]">
              <li>{VENUE_META.phonePlaceholder}</li>
              <li>{VENUE_META.emailPlaceholder}</li>
              <li className="leading-[1.45]">{VENUE_META.addressPlaceholder}</li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-white/70 pt-5 text-[12.5px] text-[#52655F]">
          © {new Date().getFullYear()} GO.Land · Editable imagery in src/data/venue.ts
        </p>
      </LiquidGlass>
    </footer>
  )
}
