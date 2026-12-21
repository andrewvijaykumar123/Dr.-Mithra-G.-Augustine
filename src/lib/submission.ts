export const submissionTypes = ['Personal memory', 'Historical information', 'Photograph contribution', 'Video link', 'Correction', 'Source suggestion'] as const

export interface Submission {
  type: string
  name: string
  relation: string
  message: string
  link: string
  permission: boolean
}

export function buildSubmission(s: Submission) {
  const subject = `Tribute submission: ${s.type}`
  const body = [
    `Type: ${s.type}`,
    `Name: ${s.name || '(not provided)'}`,
    `Relationship to Dr. Augustine: ${s.relation || '(not provided)'}`,
    `Link or source: ${s.link || '(none)'}`,
    `Permission to publish with attribution: ${s.permission ? 'Yes' : 'No'}`,
    '',
    s.message,
    '',
    s.type === 'Photograph contribution' ? 'Please attach the photograph(s) to this email and state who holds the rights.' : '',
  ].join('\n')
  return { subject, body }
}

export function buildMailto(to: string, s: Submission) {
  const { subject, body } = buildSubmission(s)
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
