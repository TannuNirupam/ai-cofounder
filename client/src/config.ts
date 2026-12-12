// Project-level settings shown across the site.
export const SITE = {
  name: 'AI Co-Founder',
  tagline: 'From Idea to MVP',
  subtitle: 'Your technical partner for building products',
  repoUrl: 'https://github.com/TannuNirupam/ai-cofounder',
  credits: {
    builtBy: ['Tannu Nirupam'],
    event: 'Minor Project 2026-27, Jagannath University, Jaipur',
  },
} as const

// Optional back end (Node + Express + MongoDB + Gemini), chosen at build time:
//   VITE_API_URL=same-origin            → the API is served from this site's /api (Vercel)
//   VITE_API_URL=https://example.com    → a separately hosted API (needs CORS)
//   unset                               → no API: the rule-based co-founder runs in the browser
const rawApi = String(import.meta.env.VITE_API_URL ?? '').trim()
export const API_ENABLED = rawApi !== ''
export const API_URL = rawApi === 'same-origin' ? '' : rawApi.replace(/\/$/, '')
