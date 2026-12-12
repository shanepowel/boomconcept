import 'server-only'
import type { ContactTopic } from '@/content/contact-topics'
import { getBrandMoments, getPage, getTherapyAreas } from './data'

export async function getEnquiryContext(topic: ContactTopic, {
  stage, lineup, specialism,
}: { stage?: unknown; lineup?: unknown; specialism?: unknown }) {
  if (topic === 'credentials' && typeof specialism === 'string' && specialism.length <= 160) {
    const area = (await getTherapyAreas({ stega: false })).find(({ name }) => name === specialism)
    if (area) return { label: area.name, href: 'specialism=' + encodeURIComponent(area.name) }
  }
  if (topic !== 'brief') return undefined

  if (typeof stage === 'string' && stage.length <= 160) {
    const moment = (await getBrandMoments()).find((item) => item.stage === stage)
    if (moment) return { label: moment.stage, href: 'stage=' + encodeURIComponent(stage) }
  }
  if (typeof lineup === 'string' && lineup.length <= 160) {
    const home = await getPage('home', { stega: false })
    const brief = home.lineups?.find((item) => item.id === lineup)
    if (brief) return { label: brief.title, href: 'lineup=' + encodeURIComponent(lineup) }
  }
}
