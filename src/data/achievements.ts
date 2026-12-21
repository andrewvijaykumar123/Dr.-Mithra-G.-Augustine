import type { Achievement, Honour, Organization } from '../types/content'

export const achievements: Achievement[] = [
  {
    id: 'autonomy',
    title: 'Academic autonomy and integrity',
    summary: 'He led MCC while it was among the first autonomous colleges in Tamil Nadu.',
    detail:
      'The Hindu notes that the UGC introduced autonomous colleges in 1978 and that academic integrity was the cornerstone of the model. It credits him with never compromising on integrity in the way assessments were carried out.',
    sourceIds: ['the-hindu'],
  },
  {
    id: 'curriculum',
    title: 'Curriculum modernisation',
    summary: 'With his heads of department he revised syllabi to make them contemporary.',
    detail:
      'According to The Hindu, he also decentralised departments so developments in a field could reach students without waiting for central approval.',
    sourceIds: ['the-hindu'],
  },
  {
    id: 'faculty',
    title: 'Faculty development',
    summary: 'He equipped staff to keep learning so that knowledge could pass to students.',
    detail: 'The Hindu describes the revised syllabus and the effort to equip staff as parts of one approach.',
    sourceIds: ['the-hindu'],
  },
  {
    id: 'archives',
    title: 'The College Archives',
    summary: 'In 1982 the archives became a special unit under an archivist.',
    detail:
      'When the Miller Memorial Library moved to new premises in 1982, he commissioned the archives as a distinct unit. The MCC Alumni Association says this improved the preservation and accessibility of the college’s historical records.',
    sourceIds: ['mcc-alumni', 'matters-india'],
  },
  {
    id: 'halls',
    title: 'Halls, discipline and dignity',
    summary: 'He nurtured the residential hall system and addressed students with respect.',
    detail:
      'The Hindu describes discipline kept in a spirit of tradition rather than as a penal code. The Week relays a student’s account of being treated with dignity even when corrected.',
    sourceIds: ['the-hindu', 'the-week'],
  },
  {
    id: 'sesquicentennial',
    title: 'The sesquicentennial, 1987',
    summary: 'He was Principal when MCC marked 150 years.',
    detail:
      'The Hindu records the Prime Minister’s attendance. Matters India adds that the Institute for Advanced Christian Studies was started at the jubilee to address current societal issues from a Christian perspective.',
    sourceIds: ['the-hindu', 'matters-india'],
  },
]

export const organizations: Organization[] = [
  { id: 'ecc', name: 'Ecumenical Christian Centre, Bengaluru', role: 'Director', years: '1990–1997 (seven years)', sourceIds: ['matters-india', 'the-hindu'] },
  { id: 'wcc', name: 'World Council of Churches (Geneva)', role: 'General Secretary, Association of Christian Institutes for Social Concern in Asia (under the WCC)', years: 'Until 1997', sourceIds: ['matters-india'] },
  { id: 'cmc', name: 'Christian Medical College, Vellore', role: 'Chairman of the Governing Council', sourceIds: ['matters-india'] },
  { id: 'acci', name: 'Association of Christian Colleges in India', role: 'President', sourceIds: ['matters-india'] },
  { id: 'utc', name: 'United Theological College, Bengaluru', role: 'Member of the Council', sourceIds: ['matters-india'] },
  { id: 'ubchea', name: 'United Board for Christian Higher Education in Asia', role: 'Trustee', sourceIds: ['matters-india'] },
  { id: 'ugc', name: 'University Grants Commission', role: 'Member of several committees, representing Christian higher education institutions', sourceIds: ['matters-india'] },
]

export const honours: Honour[] = [
  {
    id: 'fulbright',
    title: 'Fulbright–Smith-Mundt Scholar',
    institution: 'Scholarship for study in the United States',
    detail: 'Recorded as a Fulbright–Smith-Mundt scholar by Matters India, The Hindu and The Week.',
    sourceIds: ['matters-india', 'the-hindu', 'the-week'],
  },
  {
    id: 'danforth',
    title: 'Danforth Scholar',
    institution: 'Danforth scholarship',
    detail: 'Recorded as a Danforth scholar by Matters India, The Hindu and The Week.',
    sourceIds: ['matters-india', 'the-hindu', 'the-week'],
  },
  {
    id: 'phd',
    title: 'Doctorate',
    institution: 'Ohio State University, USA',
    year: '1962',
    detail: 'Doctorate obtained in 1962.',
    sourceIds: ['matters-india'],
  },
  {
    id: 'davidson',
    title: 'Honorary Doctor of Laws',
    institution: 'Davidson College, North Carolina, USA',
    year: '1992',
    detail: 'Conferred in recognition of his services to higher education in India.',
    sourceIds: ['matters-india'],
  },
]
