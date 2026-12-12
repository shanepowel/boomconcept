import { defineLive } from 'next-sanity/live'
import { client } from './client'
import { readToken } from './env'

// Browser streams require a Sanity CORS entry for the deployment's origin.
export const publishedLiveContentEnabled =
  process.env.SANITY_LIVE_CONTENT_ENABLED === undefined
    ? process.env.VERCEL_ENV === 'production'
    : process.env.SANITY_LIVE_CONTENT_ENABLED === 'true'

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: readToken || false,
  browserToken: readToken || false,
  fetchOptions: publishedLiveContentEnabled ? undefined : { revalidate: 60 },
})
