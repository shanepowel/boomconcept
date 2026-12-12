// Enable only after this deployment serves its Vercel Web Analytics script.
export const webAnalyticsEnabled = process.env.VERCEL_ENV === 'production'
  && process.env.ENABLE_WEB_ANALYTICS === 'true'
