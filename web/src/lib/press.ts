import type { PressKit, SiteSettings } from '@/content/types'

/** The quotable "About BOOM!" text: the edited boilerplate, or one built from Site settings. */
export function boilerplateFor(press: PressKit, settings: SiteSettings) {
  if (press.boilerplate?.trim()) return press.boilerplate.trim()
  const cities = settings.offices.map((office) => office.city)
  const where = cities.length > 1 ? `${cities.slice(0, -1).join(', ')} and ${cities.at(-1)}` : cities[0]
  return `${settings.description} BOOM! has a team of around ${settings.teamSize} people across ${where}.`
}

export function pressEmail(press: PressKit, settings: SiteSettings) {
  return press.contactEmail || settings.enquiriesEmail
}
