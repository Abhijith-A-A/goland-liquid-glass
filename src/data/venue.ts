export interface ZoneItem {
  id: string
  name: string
  shortLabel: string
  tagline: string
  description: string
  image: string
  imageAlt: string
  durationMin: number
  pricePerGuest: number
  capacityLabel: string
  ageLabel: string
  levelLabel: string
  highlights: string[]
}

export interface EventPackage {
  id: string
  label: string
  title: string
  duration: string
  guestsRange: string
  startingPrice: number
  summary: string
  includes: string[]
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

/**
 * Editable venue config. Swap files inside /public/images/ anytime.
 */
export const VENUE_ZONES: ZoneItem[] = [
  {
    id: 'vr-arena',
    name: 'GO.Land VR Arena',
    shortLabel: 'VR Arena',
    tagline: 'Untethered free-roam play beside the main lodge',
    description:
      'Step onto the open geometric floor where friends spectate from leather booths and wooden rails. Wireless headsets track full-body movement with zero cables.',
    image: './images/vr-arena.jpg',
    imageAlt:
      'Players wearing wireless VR headsets inside the GO.Land geometric arena while friends cheer nearby.',
    durationMin: 30,
    pricePerGuest: 18,
    capacityLabel: '2–6 players',
    ageLabel: 'Ages 9+',
    levelLabel: 'Ground Floor',
    highlights: [
      'Full wireless room-scale tracking',
      'Open spectator rail and lounge seating',
      'Co-op escapes and family rounds',
    ],
  },
  {
    id: 'saloon-laser',
    name: 'Western Saloon Laser Tag',
    shortLabel: 'Saloon Tag',
    tagline: 'Two-story frontier town built in real timber',
    description:
      'Swing through saloon doors, dart behind oak barrels, and hold the upstairs catwalk overlooking Main Street with warm lanterns and responsive vests.',
    image: './images/saloon-laser-tag.jpg',
    imageAlt:
      'Two-story Western Saloon laser tag arena with wooden balconies, amber lanterns, and players in red and green vests.',
    durationMin: 25,
    pricePerGuest: 15,
    capacityLabel: '6–24 players',
    ageLabel: 'Ages 7+',
    levelLabel: 'Two Levels',
    highlights: [
      'Elevated bridge over central street',
      'Red and green reactive team vests',
      'Capture, Classic, and Sheriff modes',
    ],
  },
  {
    id: 'stone-maze',
    name: 'Stone Courtyard Maze',
    shortLabel: 'Maze View',
    tagline: 'Timber walkways overlooking the bowling hall',
    description:
      'A multi-level flank wraps around stone corridors and upper railings with sweeping sightlines straight across the glowing maple lanes.',
    image: './images/laser-tag-maze.jpg',
    imageAlt:
      'Elevated timber walkway inside the stone-and-wood laser tag maze looking out toward bowling lanes.',
    durationMin: 25,
    pricePerGuest: 15,
    capacityLabel: '6–24 players',
    ageLabel: 'Ages 7+',
    levelLabel: 'Upper & Lower',
    highlights: [
      'Direct sightline to bowling hall',
      'Illuminated stone wall base targets',
      'Wide flanking routes for squads',
    ],
  },
  {
    id: 'bowling-bar',
    name: 'Daylight Bowling & Bar',
    shortLabel: 'Bowling',
    tagline: 'Maple lanes, cognac booths, hillside views',
    description:
      'Full-length hardwood lanes lit by panoramic windows. Order craft drinks, fries, and shareable plates straight to your booth between frames.',
    image: './images/bowling-lanes.jpg',
    imageAlt:
      'Warm maple bowling lanes with cognac leather seating and bright windows overlooking green hills.',
    durationMin: 60,
    pricePerGuest: 14,
    capacityLabel: '1–6 per lane',
    ageLabel: 'All ages',
    levelLabel: 'Ground Floor',
    highlights: [
      'Auto-bumpers for younger bowlers',
      'Full draft bar and table service',
      'Panoramic daylight windows',
    ],
  },
]

export const ENTRANCE_COMPARE = {
  exterior: {
    image: './images/laser-tag-entrance.jpg',
    label: 'Timber Entrance',
    caption: 'Stone arcade archway facing the bowling hall',
  },
  interior: {
    image: './images/laser-tag-maze.jpg',
    label: 'Upper Catwalk',
    caption: 'Two-story stone maze and elevated balcony',
  },
}

export const EVENTS_IMAGE = {
  image: './images/events-mezzanine.jpg',
  alt: 'Upstairs wood-paneled birthday mezzanine overlooking bowling lanes with long tables and sage balloons.',
}

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'birthday',
    label: 'Kids Birthday',
    title: 'Upstairs Mezzanine Birthday',
    duration: '2.5 hours',
    guestsRange: '10–28 guests',
    startingPrice: 390,
    summary:
      'Private balcony overlooking the lanes with long wooden tables, custom chalkboard greeting, and guided game rotations.',
    includes: [
      'Reserved upstairs table with balloon styling',
      '2 Laser Tag rounds + 1 hour bowling',
      'Pizza, fries, and cold drinks per guest',
      'Dedicated host for briefing and cake timing',
    ],
  },
  {
    id: 'team',
    label: 'Team Offsite',
    title: 'Daylight Team Social',
    duration: '3 hours',
    guestsRange: '12–60 guests',
    startingPrice: 680,
    summary:
      'Friendly competition across VR co-op missions, Saloon Laser Tag brackets, and draft service by the maple lanes.',
    includes: [
      'Tournament bracket across two Laser Tag decks',
      'Rotating free-roam VR arena slots',
      'Reserved booths and shared bar platters',
      'Optional acoustic check-in space',
    ],
  },
  {
    id: 'buyout',
    label: 'Private Buyout',
    title: 'Full Lodge Evening',
    duration: '4 hours',
    guestsRange: '40–150 guests',
    startingPrice: 2400,
    summary:
      'Every lane, headset, vest, and balcony reserved exclusively for milestone nights or company gatherings.',
    includes: [
      'Unlimited access to all 4 lodge zones',
      'Full staffed bar and grazing menu',
      'Custom chalkboard signage on mezzanine',
      'Dedicated event coordinator on site',
    ],
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'walk-ins',
    question: 'Do we need to book ahead or are walk-ins welcome?',
    answer:
      'Walk-ins work well on weekdays for bowling and open VR slots. On weekends or for Laser Tag groups of 6+, reserve online to lock your window.',
  },
  {
    id: 'age-groups',
    question: 'What ages can play each attraction?',
    answer:
      'Bowling welcomes all ages with optional auto-bumpers. Laser Tag fits ages 7+ with lightweight vests. Free-roam VR headsets are tuned for ages 9+.',
  },
  {
    id: 'food-drink',
    question: 'Can we order food and drinks to the lanes or lounge?',
    answer:
      'Yes. Burgers, wood-fired pizza, fries, espresso, and cold beers are served straight to bowling booths, VR sofas, and upstairs party tables.',
  },
  {
    id: 'accessibility',
    question: 'Is the ground floor step-free?',
    answer:
      'Main entrance, VR Arena, bowling hall, bar, and lower Laser Tag level are step-free. Upper mezzanine and catwalks use wide timber stairs.',
  },
  {
    id: 'reschedule',
    question: 'Can we reschedule if group size changes?',
    answer:
      'Adjust player counts or move your booking up to 24 hours before arrival at no fee. Full buyouts require 7 days notice.',
  },
]

export const FUTURE_MEDIA_SLOTS = [
  {
    id: 'slot-cafe',
    title: 'Kitchen & Bar Menu',
    hint: 'Add cafe-menu.jpg in /public/images/ to showcase plates and pours.',
  },
  {
    id: 'slot-exterior',
    title: 'Hillside Lodge Exterior',
    hint: 'Add lodge-exterior.jpg in /public/images/ for arrival courtyard view.',
  },
]

export const VENUE_META = {
  hours: [
    { days: 'Mon – Thu', time: '12:00 – 22:30' },
    { days: 'Friday', time: '11:00 – 23:30' },
    { days: 'Saturday', time: '10:00 – 23:30' },
    { days: 'Sunday', time: '10:00 – 22:00' },
  ],
  phonePlaceholder: '+1 (555) 014-8920',
  emailPlaceholder: 'hello@golandlodge.example',
  addressPlaceholder: '148 Timber Ridge Road (editable in src/data/venue.ts)',
}
