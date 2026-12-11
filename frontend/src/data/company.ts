/**
 * Company details and copy shared by the navigation, footer, home page and
 * contact page. Edit them here and they update everywhere.
 */

export const COMPANY = {
  name: 'Vincere Engineering Services',
  shortName: 'VES',
  email: 'contact@vesco.lk',
  phone: '071-1103585',
  phoneHref: 'tel:0711103585',
  location: 'Sri Lanka',
}

export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/vincere-engineering-services-ves' },
  { label: 'Facebook', href: 'https://web.facebook.com/profile.php?id=61576463671476' },
  { label: 'YouTube', href: 'https://www.youtube.com/@vescoengineering' },
]

export const ELECHUB = {
  name: 'ELEC-HUB',
  url: 'https://elechub-eta.vercel.app/',
  headline: 'Electrical installation design, in one workspace.',
  summary:
    'From catalogue prices to load calculations, breaker and cable selection, single-line diagrams, estimates and site records: every step of a low-voltage installation, in one place.',
  /** Public launch window shown on the site. Confirm before going live. */
  launch: 'Summer 2027',
  facts: [
    { value: '4,000+', label: 'priced catalogue items' },
    { value: 'BS 7671', label: 'design logic' },
    { value: 'SLD', label: 'generated from your inputs' },
    { value: '.xlsx', label: 'BOQ export for CostX' },
  ],
  /** Feature tour: screenshots live in /public/elechub */
  tour: [
    {
      id: 'design',
      title: 'Load, breaker & cable selection',
      text: 'Calculate the loads for a project, then select circuit breakers and cables from a digital library that checks every circuit.',
      image: '/elechub/modules.webp',
      width: 1600,
      height: 585,
    },
    {
      id: 'sld',
      title: 'SLD generator',
      text: 'Load calculation, breaker selection and cable sizing come together to draw the single-line diagram for you.',
      image: '/elechub/sld.webp',
      width: 628,
      height: 726,
    },
    {
      id: 'pricing',
      title: 'Pricing catalogue',
      text: 'More than 4,000 mechanical, electrical and plumbing items with Sri Lankan pricing, kept up to date as rates change.',
      image: '/elechub/pricing.webp',
      width: 1262,
      height: 504,
    },
    {
      id: 'estimate',
      title: "Engineer's estimate",
      text: 'Prepare quantities, rates and estimates, then export a ready .xlsx file for BOQ preparation in CostX.',
      image: '/elechub/estimate.webp',
      width: 630,
      height: 684,
    },
    {
      id: 'site',
      title: "Site engineer's tool",
      text: 'Record each site visit with photos, locations and notes, and turn it into a short PDF report instead of a pile of images.',
      image: '/elechub/site-notes.webp',
      width: 1600,
      height: 638,
    },
  ],
}

export const FILM = {
  src: '/media/ves-trailer.mp4',
  poster: '/media/ves-trailer-poster.webp',
}

export type ServiceId = 'wiring' | 'design' | 'ai' | 'iot' | 'software' | 'mechanical'

export interface Service {
  id: ServiceId
  name: string
  summary: string
  points: string[]
  specs: { k: string; v: string }[]
}

export const SERVICES: Service[] = [
  {
    id: 'wiring',
    name: 'Electrical Wiring',
    summary:
      'Domestic and industrial wiring, installed and tested properly: from a new home to a three-phase factory floor, a rewire or a new distribution board.',
    points: ['New installations and rewiring', 'Distribution boards and protection', 'Three-phase industrial power', 'Inspection, testing and fault finding'],
    specs: [
      { k: 'Domestic', v: '230 V · 1φ' },
      { k: 'Industrial', v: '400 V · 3φ' },
    ],
  },
  {
    id: 'design',
    name: 'Electrical Design',
    summary:
      'Installation design on paper before a single cable is pulled: load calculations, cable sizing, breaker selection and single-line diagrams.',
    points: ['Load and maximum demand', 'Cable sizing and voltage drop', 'Breaker and RCD selection', 'Single-line diagrams'],
    specs: [
      { k: 'Standard', v: 'BS 7671' },
      { k: 'Deliverable', v: 'SLDs & reports' },
    ],
  },
  {
    id: 'ai',
    name: 'AI & Machine Learning',
    summary:
      'Models that see, detect and decide, built around a real problem and integrated into a product that people use every day.',
    points: ['Computer vision', 'Detection and classification', 'Prediction from sensor data', 'Deployment into apps and devices'],
    specs: [
      { k: 'Focus', v: 'Vision' },
      { k: 'Output', v: 'Deployed' },
    ],
  },
  {
    id: 'iot',
    name: 'Embedded Systems & IoT',
    summary:
      'Complete embedded products, built end to end: circuit and PCB design, board fabrication, STM32 and Raspberry Pi firmware, and the apps that monitor and control them.',
    points: ['STM32 and Raspberry Pi systems', 'PCB design and fabrication', 'Sensors, control and automation', 'Full builds, from prototype to installed'],
    specs: [
      { k: 'Platforms', v: 'STM32 · Raspberry Pi' },
      { k: 'Delivery', v: 'PCB to product' },
    ],
  },
  {
    id: 'software',
    name: 'Software & Web',
    summary:
      'Websites, web apps and internal systems that replace paperwork, with secure sign-in, clean interfaces and APIs that hold up.',
    points: ['Company websites', 'Full-stack web applications', 'Management systems', 'Secure REST APIs'],
    specs: [
      { k: 'Stack', v: 'Full-stack' },
      { k: 'Access', v: 'Role-based' },
    ],
  },
  {
    id: 'mechanical',
    name: 'Mechanical Design',
    summary:
      '3D modelling in SolidWorks, from single parts to complete assemblies with drawings ready for fabrication and prototyping.',
    points: ['Part and assembly modelling', 'Enclosures and fixtures', 'Fabrication drawings', 'Prototype support'],
    specs: [
      { k: 'Tool', v: 'SolidWorks' },
      { k: 'Output', v: '3D · 2D' },
    ],
  },
]

export const PROCESS = [
  { title: 'Survey', text: 'We learn the site, the requirement and the constraints, and agree on what done looks like.' },
  { title: 'Design', text: 'Calculations, drawings, architecture or 3D models, checked before anything is built.' },
  { title: 'Build', text: 'Installation, development or fabrication, tested at every stage.' },
  { title: 'Hand over', text: 'Documentation, training and support after the job is done.' },
]
