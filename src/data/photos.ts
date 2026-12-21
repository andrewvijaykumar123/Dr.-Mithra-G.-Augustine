import type { MediaCard, Photo } from '../types/content'

export const photoCategories = [
  'Portraits',
  'Early Life',
  'Academic Career',
  'MCC',
  'Leadership',
  'Historic Events',
  'Family',
  'Memorial',
  'Other',
] as const

// Photographs are added here only once reuse rights are confirmed (see MEDIA_RIGHTS.md).
export const photos: Photo[] = []

// Photographs that exist at their publishers, shown as links rather than rehosted.
export const photoSourceCards: MediaCard[] = [
  {
    id: 'ph-hindu-portrait',
    title: 'Portrait of Prof. Mithra G. Augustine',
    description: 'Published with The Hindu’s tribute by P.A. Mathew. View it at the publisher.',
    category: 'Portraits',
    sourceName: 'The Hindu',
    sourceUrl: 'https://www.thehindu.com/news/cities/chennai/obituary-dr-mithra-g-augustine-former-principal-of-madras-christian-college/article69236669.ece',
    date: '2025-02-19',
    rightsStatus: 'link-only',
  },
  {
    id: 'ph-week-150',
    title: 'MCC 150th anniversary celebrations',
    description: 'A photograph with the Prime Minister, the Governor and the Bishop of Madras, published by The Week. The caption refers to MCC School’s 150th anniversary.',
    category: 'Historic Events',
    sourceName: 'The Week',
    sourceUrl: 'https://www.theweek.in/news/india/2025/02/18/mithra-g-augustine-zoologist-and-former-principal-of-madras-christian-college-dies-at-95.html',
    date: '1987',
    rightsStatus: 'link-only',
  },
  {
    id: 'ph-week-family',
    title: 'With his wife, Beulah Vasantha',
    description: 'A family photograph published by The Week. View it at the publisher.',
    category: 'Family',
    sourceName: 'The Week',
    sourceUrl: 'https://www.theweek.in/news/india/2025/02/18/mithra-g-augustine-zoologist-and-former-principal-of-madras-christian-college-dies-at-95.html',
    date: '2025-02-18',
    rightsStatus: 'link-only',
  },
  {
    id: 'ph-mcc-alumni',
    title: 'Illustration for the MCC Alumni tribute',
    description: 'Images accompany the Alumni Association’s article on his legacy. View them at MCC Alumni.',
    category: 'MCC',
    sourceName: 'MCC Alumni Association',
    sourceUrl: 'https://alumni.mcc.edu.in/article/the-legacy-of-mithra-g-augustine-in-shaping-madras-christian-college',
    date: '2025-02-18',
    rightsStatus: 'link-only',
  },
]
