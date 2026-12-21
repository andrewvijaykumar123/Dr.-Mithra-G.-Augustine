import { describe, expect, it } from 'vitest'
import { buildMailto } from './submission'

describe('buildMailto', () => {
  it('encodes subject and body and includes the permission flag', () => {
    const url = buildMailto('a@b.org', { type: 'Correction', name: 'Asha & Co', relation: '', message: 'Line 1\nLine 2', link: '', permission: true })
    expect(url.startsWith('mailto:a@b.org?subject=Tribute%20submission%3A%20Correction&body=')).toBe(true)
    const body = decodeURIComponent(url.split('body=')[1])
    expect(body).toContain('Name: Asha & Co')
    expect(body).toContain('Permission to publish with attribution: Yes')
    expect(body).toContain('Line 1\nLine 2')
  })

  it('asks for rights information on photograph contributions', () => {
    const url = buildMailto('a@b.org', { type: 'Photograph contribution', name: '', relation: '', message: 'x', link: '', permission: false })
    expect(decodeURIComponent(url)).toContain('who holds the rights')
  })
})
