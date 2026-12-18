import type { SectionCopy } from './page-sections'

// Shapes the site renders. Sanity documents are mapped into these in src/lib/data.ts,
// and src/content/fallback.ts provides the same shapes when Sanity is not configured.

export type Img = { src: string; alt: string; width?: number; height?: number; caption?: string; credit?: string }

export type ServicesCopy = {
  disciplines?: { id: string; name: string; heading: string; body: string; questions: string[]; services: string[] }[]
  capabilities?: { title: string; body: string }[]
  processSteps?: { title: string; body: string }[]
}

export type PageCopy = {
  editorialLists?: import('./editorial-lists').EditorialLists
  servicesCopy?: ServicesCopy
  eyebrow?: string
  title: string
  lede?: string
  seoTitle?: string
  seoDescription?: string
  image?: Img
  sections?: Record<string, Partial<SectionCopy>>
  lineups?: Lineup[]
}

export type PageKey = 'home' | 'insights' | 'work' | 'services' | 'therapyAreas' | 'about' | 'careers' | 'contact'

export type Stat = { value: string; label: string }
export type Office = {
  city: string
  detail?: string
  address?: string
  lat?: number
  lng?: number
  timeZone?: string
}

export type SiteSettings = {
  name: string
  description: string
  teamSize: string
  proofPoints: string[]
  stats: Stat[]
  offices: Office[]
  enquiriesEmail: string
  careersEmail: string
  linkedinUrl: string
  companyNumber: string
  vatNumber: string
  registeredOffice: string
  danishEntity: { name: string; cvr: string }
  sustainabilityUrl: string
  legal: { label: string; href: string }[]
}

export type TeamMember = {
  slug: string
  name: string
  fullName: string
  role: string
  discipline: string
  bio: string
  photo: Img
  linkedinUrl?: string
  email?: string
  phone?: string
  isFounder?: boolean
  showOnContact?: boolean
}

export type TherapyArea = { name: string; conditions: string; keywords: string[] }
export type BrandMoment = { stage: string; title: string; body: string; proof?: string; tags: string[]; caseSlug?: string }
export type SpecialistArea = { name: string; challenge: string; experience: string }
export type Lineup = {
  id: string
  title: string
  approach: string
  disciplines: string[]
  people: string[]
  caseSlug?: string
}
export type CaseStudy = {
  slug: string
  image?: Img
  title: string
  therapyArea: string
  challenge: string
  audience: string
  work: string
  outcome: string
  isExample: boolean
}
export type Perk = { title: string; body: string }

export type CareersRole = {
  id: string
  title: string
  location: string
  workingPattern?: string
  summary: string
  applicationUrl: string
}

export type PressRelease = { title: string; date: string; summary?: string; href?: string }
export type PressCoverage = { outlet: string; headline: string; date: string; url: string }
export type PressKit = {
  /** Empty means: build it from Site settings. */
  boilerplate?: string
  /** Team member slugs, in order. */
  spokespeople: string[]
  contactName?: string
  contactRole?: string
  contactEmail?: string
  contactPhone?: string
  releases: PressRelease[]
  coverage: PressCoverage[]
  /** When the press document was last edited in Sanity. */
  updatedAt?: string
}
