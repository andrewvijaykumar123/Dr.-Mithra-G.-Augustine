import type { Quote } from '../types/content'

// No verified direct quotation of Dr. Augustine has been located yet.
export const quotes: Quote[] = [
  {
    id: 'q-institution',
    kind: 'Recollection by others',
    text: 'This is our institution, not mine. We build it. What you as a student do makes an impact as much as what I as a principal do.',
    attributedTo: 'Recalled by Sameer Nagarajan of a formal address to students',
    context: 'Quoted from memory by a former student in The Hindu’s tribute. It is a recollection, not a transcript.',
    sourceId: 'the-hindu',
  },
  {
    id: 'q-integrity',
    kind: 'Editorial interpretation',
    text: 'Academic integrity was the cornerstone of autonomy, and a leader had to embody it.',
    attributedTo: 'Paraphrase of P.A. Mathew’s assessment',
    context: 'A summary of the Hindu tribute’s view of his principalship. These are not his words.',
    sourceId: 'the-hindu',
  },
  {
    id: 'q-miller',
    kind: 'Cited by others (not his words)',
    text: 'College is educating, not training.',
    attributedTo: 'William Miller, cited by P.A. Mathew',
    context: 'The Hindu’s author says Dr. Augustine practised this view of education. The words belong to William Miller.',
    sourceId: 'the-hindu',
  },
]
