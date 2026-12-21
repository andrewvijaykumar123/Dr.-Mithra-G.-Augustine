import { useState, type FormEvent } from 'react'
import { Section } from '../components/Section'
import { CONTACT_EMAIL, CONTACT_EMAIL_IS_PLACEHOLDER } from '../lib/config'
import { buildMailto, buildSubmission, submissionTypes, type Submission } from '../lib/submission'

const field = 'mt-2 block min-h-11 w-full border border-charcoal/30 bg-white px-3 py-2 focus:border-forest'

export function ShareMemory() {
  const [s, setS] = useState<Submission>({ type: submissionTypes[0], name: '', relation: '', message: '', link: '', permission: false })
  const [copied, setCopied] = useState(false)
  const set = <K extends keyof Submission>(k: K, v: Submission[K]) => setS((p) => ({ ...p, [k]: v }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    window.location.href = buildMailto(CONTACT_EMAIL, s)
  }
  const copy = async () => {
    const { subject, body } = buildSubmission(s)
    await navigator.clipboard?.writeText(`To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`)
    setCopied(true)
  }

  return (
    <Section
      id="share"
      eyebrow="Contribute"
      title="Share a memory"
      intro="This site is static, so nothing you type here is stored or sent automatically. The form prepares an email in your own mail app. Submissions are reviewed by an editor and never published without approval."
    >
      <form onSubmit={onSubmit} className="grid max-w-3xl gap-5">
        <label>
          What would you like to send?
          <select className={field} value={s.type} onChange={(e) => set('type', e.target.value)}>
            {submissionTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label>Your name<input className={field} value={s.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" /></label>
          <label>Relationship to Dr. Augustine<input className={field} value={s.relation} onChange={(e) => set('relation', e.target.value)} placeholder="e.g. former student, colleague" /></label>
        </div>
        <label>
          Your message
          <textarea className={`${field} min-h-40`} required value={s.message} onChange={(e) => set('message', e.target.value)} />
        </label>
        <label>Link or source (optional)<input type="url" className={field} value={s.link} onChange={(e) => set('link', e.target.value)} placeholder="https://" /></label>
        <label className="flex items-start gap-3">
          <input type="checkbox" className="mt-1 h-5 w-5" checked={s.permission} onChange={(e) => set('permission', e.target.checked)} />
          <span>I give permission for this to be published on this site, with attribution to my name.</span>
        </label>
        {CONTACT_EMAIL_IS_PLACEHOLDER && (
          <p role="note" className="border-l-2 border-gold-deep bg-white/60 p-3 text-sm">
            The editorial email address has not been configured yet, so please use “Copy message” and send it to the site editor directly.
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="bg-forest px-6 py-3 text-ivory hover:bg-navy">Open in my email app</button>
          <button type="button" onClick={copy} className="border border-forest px-6 py-3 text-forest hover:bg-forest hover:text-ivory">Copy message</button>
          <span role="status" className="self-center text-sm">{copied ? 'Copied to clipboard.' : ''}</span>
        </div>
        <p className="text-sm text-charcoal/70">Photographs cannot be uploaded here. Attach them to the email and say who holds the rights.</p>
      </form>
    </Section>
  )
}
