import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Lightbox } from './Lightbox'
import type { Photo } from '../types/content'

const mk = (n: number, downloadable = false): Photo => ({
  id: `p${n}`, title: `Photo ${n}`, description: 'd', category: 'MCC', src: `/p${n}.jpg`, alt: `alt ${n}`,
  attribution: 'Test', rightsStatus: 'cleared', downloadable,
})

describe('Lightbox', () => {
  it('navigates with arrow keys and closes with Escape', () => {
    const onChange = vi.fn()
    const onClose = vi.fn()
    render(<Lightbox photos={[mk(1), mk(2)]} index={0} onChange={onChange} onClose={onClose} />)
    fireEvent.keyDown(window, { key: 'ArrowRight' })
    expect(onChange).toHaveBeenCalledWith(1)
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onClose).toHaveBeenCalled()
  })

  it('offers download only when permitted', () => {
    const { rerender } = render(<Lightbox photos={[mk(1)]} index={0} onChange={() => {}} onClose={() => {}} />)
    expect(screen.queryByLabelText('Download this image')).toBeNull()
    rerender(<Lightbox photos={[mk(1, true)]} index={0} onChange={() => {}} onClose={() => {}} />)
    expect(screen.getByLabelText('Download this image')).toBeInTheDocument()
  })
})
