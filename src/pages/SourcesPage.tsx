import { VTLink as Link } from '../components/VTLink'
import { SourcesList } from '../sections/SourcesList'

export default function SourcesPage() {
  return (
    <>
      <div className="bg-navy px-5 pb-0 pt-32 text-ivory sm:px-8">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="text-sm text-stone">
            <ol className="flex gap-2">
              <li><Link to="/" className="underline underline-offset-2 hover:text-gold">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Sources</li>
            </ol>
          </nav>
          <h1 className="sr-only">Sources and media rights</h1>
        </div>
      </div>
      <SourcesList />
    </>
  )
}
