export type RightsStatus =
  | 'link-only'
  | 'official-embed'
  | 'original-text'
  | 'permission-pending'
  | 'cleared'

export type Confidence = 'confirmed' | 'reported' | 'disputed'

export interface Source {
  id: string
  title: string
  publisher: string
  url: string
  date?: string
  category: 'Obituary' | 'Institutional' | 'News' | 'Video' | 'Archive'
  attribution: string
  rightsStatus: RightsStatus
  note?: string
}

export interface TimelineEvent {
  id: string
  year: string
  title: string
  summary: string
  detail: string
  confidence: Confidence
  sourceIds: string[]
}

export interface Chapter {
  id: string
  title: string
  body: string
  sourceIds: string[]
}

export interface Achievement {
  id: string
  title: string
  summary: string
  detail: string
  sourceIds: string[]
}

export interface Organization {
  id: string
  name: string
  role: string
  years?: string
  sourceIds: string[]
}

export interface Honour {
  id: string
  title: string
  institution: string
  year?: string
  detail: string
  sourceIds: string[]
}

export interface Photo {
  id: string
  title: string
  description: string
  category: string
  date?: string
  src: string
  alt: string
  attribution: string
  rightsStatus: RightsStatus
  downloadable: boolean
  sourceUrl?: string
}

export interface MediaCard {
  id: string
  title: string
  description: string
  category: string
  sourceName: string
  sourceUrl: string
  date?: string
  rightsStatus: RightsStatus
}

export interface Video {
  id: string
  youtubeId: string
  title: string
  description: string
  channel: string
  category: string
  date?: string
  sourceUrl: string
  milestoneIds: string[]
}

export interface Article {
  id: string
  headline: string
  publisher: string
  date: string
  summary: string
  category: string
  sourceUrl: string
}

export interface Tribute {
  id: string
  category: 'Students' | 'Colleagues' | 'Alumni' | 'Friends' | 'Family' | 'Institutional Leaders'
  author: string
  role: string
  text: string
  sourceId: string
}

export type QuoteKind =
  | 'Direct quotation'
  | 'Recollection by others'
  | 'Educational principle attributed to him'
  | 'Editorial interpretation'
  | 'Cited by others (not his words)'

export interface Quote {
  id: string
  kind: QuoteKind
  text: string
  attributedTo: string
  context: string
  sourceId: string
}
