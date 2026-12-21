import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Download, X, ZoomIn, ZoomOut } from 'lucide-react'
import type { Photo } from '../types/content'

export function Lightbox({ photos, index, onClose, onChange }: { photos: Photo[]; index: number; onClose: () => void; onChange: (i: number) => void }) {
  const [zoom, setZoom] = useState(1)
  const closeRef = useRef<HTMLButtonElement>(null)
  const photo = photos[index]
  const go = (d: number) => {
    setZoom(1)
    onChange((index + d + photos.length) % photos.length)
  }

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, z + 0.5))
      else if (e.key === '-') setZoom((z) => Math.max(1, z - 0.5))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const btn = 'grid h-11 w-11 place-items-center border border-ivory/30 text-ivory hover:border-gold hover:text-gold'
  return (
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" data-lenis-prevent className="fixed inset-0 z-[70] flex flex-col bg-navy/95 text-ivory">
      <div className="flex items-center justify-end gap-2 p-3">
        <button type="button" className={btn} aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(1, z - 0.5))}><ZoomOut size={18} /></button>
        <button type="button" className={btn} aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(3, z + 0.5))}><ZoomIn size={18} /></button>
        {photo.downloadable && (
          <a className={btn} href={photo.src} download aria-label="Download this image"><Download size={18} /></a>
        )}
        <button ref={closeRef} type="button" className={btn} aria-label="Close viewer" onClick={onClose}><X size={18} /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto px-12">
        <button type="button" className={`${btn} absolute left-2 z-10`} aria-label="Previous photo" onClick={() => go(-1)}><ChevronLeft /></button>
        <img src={photo.src} alt={photo.alt} style={{ transform: `scale(${zoom})` }} className="max-h-full max-w-full object-contain transition-transform" />
        <button type="button" className={`${btn} absolute right-2 z-10`} aria-label="Next photo" onClick={() => go(1)}><ChevronRight /></button>
      </div>
      <div className="p-4 text-center">
        <p className="display text-2xl">{photo.title}</p>
        <p className="mt-1 text-sm text-ivory/80">{photo.description}</p>
        <p className="mt-1 text-xs text-stone">
          {photo.attribution}
          {photo.date ? ` · ${photo.date}` : ''} · {index + 1} / {photos.length}
        </p>
      </div>
    </div>
  )
}
