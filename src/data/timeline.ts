import type { TimelineEvent } from '../types/content'

export const timeline: TimelineEvent[] = [
  {
    id: 'birth',
    year: '1930',
    title: 'Born in Guntur',
    summary: 'Mithra Gandham Augustine is born on 25 June in Guntur, Andhra Pradesh.',
    detail:
      'Matters India reports 25 June 1930 at Guntur. The MCC Alumni Association article gives 1929 as his birth year, and two obituaries describe him as 95 at his passing, which also points to 1929. This site follows the 1930 date supplied for the project and flags the discrepancy openly.',
    confidence: 'disputed',
    sourceIds: ['matters-india', 'mcc-alumni', 'the-week'],
  },
  {
    id: 'student',
    year: 'Early years',
    title: 'A student in “the woods”',
    summary: 'He studies at Madras Christian College and comes to know the Tambaram campus as a student.',
    detail:
      'The Week and Matters India both record that he was first a student at MCC. The years of his study are not given in the sources reviewed, so none are stated here.',
    confidence: 'reported',
    sourceIds: ['the-week', 'matters-india'],
  },
  {
    id: 'phd',
    year: '1962',
    title: 'Doctorate at Ohio State University',
    summary: 'A Fulbright–Smith-Mundt and Danforth scholar, he earns his doctorate and chooses to return to MCC.',
    detail:
      'Matters India records a 1962 doctorate from Ohio State University. The Hindu notes he could have remained in Ohio but returned to begin his career as a lecturer in the Zoology department.',
    confidence: 'confirmed',
    sourceIds: ['matters-india', 'the-hindu', 'the-week'],
  },
  {
    id: 'warden-hod',
    year: 'Dates not recorded',
    title: 'Warden and Head of Zoology',
    summary: 'He serves as warden of Bishop Heber Hall and as professor and head of the Department of Zoology.',
    detail:
      'The Hindu credits his long years as warden of Bishop Heber Hall with his understanding of young people. The exact years of each role are not stated in the sources reviewed.',
    confidence: 'reported',
    sourceIds: ['the-hindu', 'the-week', 'matters-india'],
  },
  {
    id: 'principal',
    year: '1981',
    title: 'Becomes the 14th Principal of MCC',
    summary: 'He begins an eight-year principalship at one of India’s oldest colleges, at a time when MCC was among the first autonomous colleges in Tamil Nadu.',
    detail:
      'The MCC Alumni Association, The Week and The Hindu give his principalship as 1981 to 1989. The Hindu places his work within the UGC’s autonomous-colleges model introduced in 1978.',
    confidence: 'confirmed',
    sourceIds: ['mcc-alumni', 'the-week', 'the-hindu'],
  },
  {
    id: 'archives',
    year: '1982',
    title: 'The College Archives take shape',
    summary: 'When the Miller Memorial Library moves to new premises, the archives are set up as a special unit under an archivist.',
    detail:
      'Both the MCC Alumni Association and Matters India credit him with commissioning the archives as a special unit in 1982.',
    confidence: 'confirmed',
    sourceIds: ['mcc-alumni', 'matters-india'],
  },
  {
    id: 'sesquicentennial',
    year: '1987',
    title: 'MCC’s 150th anniversary',
    summary: 'As principal, he leads the college through its sesquicentennial, which the then Prime Minister Rajiv Gandhi attended.',
    detail:
      'The Hindu notes the Prime Minister’s attendance. Matters India adds that the Institute for Advanced Christian Studies was started around the jubilee. Note: The Week’s photo caption of the Prime Minister’s visit refers to the 150th anniversary of the MCC School.',
    confidence: 'reported',
    sourceIds: ['the-hindu', 'matters-india', 'the-week'],
  },
  {
    id: 'retire',
    year: '1989',
    title: 'Retires from MCC',
    summary: 'He concludes his principalship and retires from the college.',
    detail:
      'The Hindu and The Week place his retirement in 1989. He continued to live in Gandham House near the campus.',
    confidence: 'confirmed',
    sourceIds: ['the-hindu', 'the-week'],
  },
  {
    id: 'ecc',
    year: '1990',
    title: 'Director, Ecumenical Christian Centre',
    summary: 'He joins the Ecumenical Christian Centre, Whitefield, Bengaluru, as its director for seven years.',
    detail:
      'Matters India records that he joined in 1990 and held the post for seven years. It adds that he was general secretary of the Association of Christian Institutes for Social Concern in Asia, under the Geneva-based World Council of Churches, until 1997. The Hindu mentions a research centre on Christianity and a passion for inter-faith relations.',
    confidence: 'reported',
    sourceIds: ['matters-india', 'the-hindu'],
  },
  {
    id: 'davidson',
    year: '1992',
    title: 'Honorary Doctor of Laws, Davidson College',
    summary: 'Davidson College, North Carolina, honours his services to higher education in India.',
    detail: 'Matters India records the honorary degree in Doctor of Laws conferred in 1992.',
    confidence: 'reported',
    sourceIds: ['matters-india'],
  },
  {
    id: 'passing',
    year: '2025',
    title: 'Passes away at Chennai',
    summary: 'He dies peacefully on 18 February. A funeral service is held at Bishop Heber Chapel, MCC.',
    detail:
      'The Week reports the service at 2 pm on 20 February at Bishop Heber Chapel, with burial afterwards at the West Tambaram CSI cemetery. MCC released a memorial video, Celebrating the Life & Legacy.',
    confidence: 'confirmed',
    sourceIds: ['the-week', 'matters-india', 'yt-memorial'],
  },
]
