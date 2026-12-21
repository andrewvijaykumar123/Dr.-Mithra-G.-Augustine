import { VTLink as Link } from '../components/VTLink'
import { PhotoArchive } from '../sections/PhotoArchive'
import { PressArchive } from '../sections/PressArchive'
import { VideoLibrary } from '../sections/VideoLibrary'

export default function ArchivePage() {
  return (
    <>
      <div className="bg-navy px-5 pb-10 pt-32 text-ivory sm:px-8">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="text-sm text-stone">
            <ol className="flex gap-2">
              <li><Link to="/" className="underline underline-offset-2 hover:text-gold">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Archive</li>
            </ol>
          </nav>
          <h1 className="display mt-6 text-5xl sm:text-6xl">The full archive</h1>
          <p className="prose-read mt-4 text-ivory/80">Photographs, videos and articles, with filters and search.</p>
        </div>
      </div>
      <PhotoArchive />
      <VideoLibrary />
      <PressArchive />
    </>
  )
}
