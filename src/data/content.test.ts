import { describe, expect, it } from 'vitest'
import { achievements, honours, organizations } from './achievements'
import { articles } from './articles'
import { quotes } from './quotes'
import { sources } from './sources'
import { timeline } from './timeline'
import { tributes } from './tributes'
import { videos } from './videos'

const ids = new Set(sources.map((s) => s.id))

describe('content integrity', () => {
  it('references only registered sources', () => {
    const refs = [
      ...timeline.flatMap((t) => t.sourceIds),
      ...achievements.flatMap((a) => a.sourceIds),
      ...organizations.flatMap((o) => o.sourceIds),
      ...honours.flatMap((h) => h.sourceIds),
      ...tributes.map((t) => t.sourceId),
      ...quotes.map((q) => q.sourceId),
    ]
    expect(refs.filter((r) => !ids.has(r))).toEqual([])
  })

  it('has unique stable ids within each dataset', () => {
    for (const set of [timeline, achievements, organizations, honours, articles, videos, tributes, quotes, sources]) {
      const list = set.map((x) => x.id)
      expect(new Set(list).size).toBe(list.length)
    }
  })

  it('links every video milestone to a real timeline event', () => {
    const t = new Set(timeline.map((e) => e.id))
    expect(videos.flatMap((v) => v.milestoneIds).filter((m) => !t.has(m))).toEqual([])
  })
})
