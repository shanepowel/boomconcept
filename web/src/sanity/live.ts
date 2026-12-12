import { defineLive } from 'next-sanity/live'
import { headers } from 'next/headers'
import { client } from './client'
import { readToken } from './env'

// Browser streams require a Sanity CORS entry for the deployment's origin.
const publishedLiveContentEnabled =
  process.env.SANITY_LIVE_CONTENT_ENABLED === undefined
    ? process.env.VERCEL_ENV === 'production'
    : process.env.SANITY_LIVE_CONTENT_ENABLED === 'true'

export async function canStreamPublishedContent() {
  if (publishedLiveContentEnabled) return true

  const previewHost = process.env.SANITY_LIVE_CONTENT_PREVIEW_HOST
  if (process.env.VERCEL_ENV !== 'preview' || !previewHost) return false

  return (await headers()).get('host') === previewHost
}

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: readToken || false,
  browserToken: readToken || false,
  fetchOptions: publishedLiveContentEnabled ? undefined : { revalidate: 60 },
})
