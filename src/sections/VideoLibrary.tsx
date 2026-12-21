import { useState } from 'react'
import { ExternalLink, Play } from 'lucide-react'
import { Section } from '../components/Section'
import { videos } from '../data/videos'
import { timeline } from '../data/timeline'
import { Reveal } from '../lib/motion'

export function VideoCard({ id }: { id: string }) {
  const v = videos.find((x) => x.id === id)!
  const [playing, setPlaying] = useState(false)
  return (
    <article className="lift glass-soft border border-ivory/10 bg-ivory/[0.03]">
      <div className="relative aspect-video bg-black">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
            title={v.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 w-full" aria-label={`Play video: ${v.title}`}>
            <img src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-gold text-navy transition-transform group-hover:scale-110">
                <Play aria-hidden="true" fill="currentColor" />
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="p-6">
        <p className="eyebrow text-gold">{v.category}</p>
        <h3 className="display mt-2 text-2xl leading-tight sm:text-3xl">{v.title}</h3>
        <p className="mt-3 text-ivory/85">{v.description}</p>
        <p className="mt-3 text-sm text-stone">
          Source: {v.channel} on YouTube. Related milestone: {v.milestoneIds.map((m) => timeline.find((t) => t.id === m)?.title).join(', ')}.
        </p>
        <a href={v.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm text-gold underline underline-offset-2">
          Watch on YouTube <ExternalLink size={13} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </article>
  )
}

export function VideoLibrary() {
  return (
    <Section
      id="videos"
      tone="navy"
      eyebrow="The library"
      title="Video documentary library"
      intro="Official recordings from Madras Christian College. Videos load from YouTube’s privacy-enhanced player only after you press play."
    >
      <ul className="grid gap-8 lg:grid-cols-2">
        {videos.map((v, i) => (
          <li key={v.id}>
            <Reveal delay={i * 0.1}>
              <VideoCard id={v.id} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
