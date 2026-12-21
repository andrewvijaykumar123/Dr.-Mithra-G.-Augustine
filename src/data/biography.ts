import type { Chapter } from '../types/content'

export const profile = {
  name: 'Dr. Mithra G. Augustine',
  fullName: 'Mithra Gandham Augustine',
  born: '25 June 1930',
  died: '18 February 2025',
  tagline: 'A Life That Inspired Generations',
  subtitle: 'A Digital Tribute to a Scholar, Educator, Visionary Leader, Mentor, and Institution Builder.',
  roles: ['Scholar', 'Educator', 'Visionary', 'Mentor'],
}

export const storyIntro =
  'He first knew Madras Christian College as a student, and returned to it as a lecturer, warden, head of department and, in time, its Principal. This is the story of a scholar who chose to build where he had been taught.'

export const storyParagraphs: string[] = [
  'Mithra Gandham Augustine was born in Guntur, Andhra Pradesh. His path led to Madras Christian College in Tambaram, whose wooded campus his friends and students would later call simply “the woods”. He studied there before crossing the world for graduate work.',
  'As a Fulbright–Smith-Mundt and Danforth scholar he went to Ohio State University and completed his doctorate in 1962. The Hindu records that he could have stayed in the United States. He came home to teach Zoology instead.',
  'Over the following decades he was lecturer and professor, warden of Bishop Heber Hall, and head of the Zoology department. In 1981 he became the college’s 14th Principal, a post he held until 1989, in the early years of India’s autonomous colleges.',
  'In those years the college set up its archives as a distinct unit and marked 150 years since its founding in 1987. Colleagues and former students describe a principal who held academic integrity as non-negotiable and who spoke to students with dignity.',
  'After MCC he directed the Ecumenical Christian Centre in Bengaluru for seven years, and served Christian higher education in India and beyond. He was recognised with an honorary Doctor of Laws by Davidson College in 1992.',
  'He died on 18 February 2025 in Chennai. Those who knew him remember a teacher whose influence reached well past the classroom.',
]

export const mccChapters: Chapter[] = [
  {
    id: 'student',
    title: 'The Student',
    body: 'He first knew the Tambaram campus as a student. The sources reviewed do not state his years of study, so this chapter awaits a verified record from the college.',
    sourceIds: ['the-week', 'matters-india'],
  },
  {
    id: 'scholar',
    title: 'The Scholar',
    body: 'A Fulbright–Smith-Mundt and Danforth scholar, he completed his doctorate at Ohio State University in 1962. Published descriptions of his research focus vary and are not yet verified here.',
    sourceIds: ['matters-india', 'the-hindu'],
  },
  {
    id: 'professor',
    title: 'The Professor',
    body: 'Rather than remain in the United States, he returned to begin his career as a lecturer in the Department of Zoology.',
    sourceIds: ['the-hindu'],
  },
  {
    id: 'warden',
    title: 'The Warden',
    body: 'His long years as warden of Bishop Heber Hall taught him, The Hindu writes, how young people think and act. The residential-hall tradition was nurtured under him.',
    sourceIds: ['the-hindu', 'the-week'],
  },
  {
    id: 'head',
    title: 'The Department Head',
    body: 'He served as professor and head of the Department of Zoology before becoming Principal.',
    sourceIds: ['the-week', 'matters-india'],
  },
  {
    id: 'principal',
    title: 'The Principal',
    body: 'From 1981 to 1989 he led the college as its 14th Principal, through the move to autonomy, the founding of the archives unit and the sesquicentennial.',
    sourceIds: ['mcc-alumni', 'the-hindu'],
  },
  {
    id: 'mentor',
    title: 'The Mentor',
    body: 'A former student recalls being called into the Principal’s office after breaking hall rules. The students were addressed as “gentlemen” and corrected with firmness and respect, and they kept their lasting regard for him.',
    sourceIds: ['the-week'],
  },
]
