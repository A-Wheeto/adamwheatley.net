// Roles for the Experience list on the About page, newest first.
// A role with no end year is the current one and shows "now". The summary shows
// under the company.
export type Role = {
  title: string
  company: string
  start: number
  end?: number
  summary?: string
}

export const experience: Role[] = [
  {
    title: 'Full-Stack Developer',
    company: 'STEM Learning',
    start: 2025,
    summary:
      'I lead development on TeachComputing.org and work across STEM Learning’s other sites for teachers and STEM Ambassadors, including the single sign-on behind them.',
  },
  {
    title: 'Junior Ruby Developer',
    company: 'STEM Learning',
    start: 2024,
    end: 2025,
    summary: 'Built features for TeachComputing.org alongside a senior Rails developer.',
  },
  {
    title: 'IT Application Support',
    company: 'STEM Learning',
    start: 2023,
    end: 2024,
    summary: 'Led the move from network shares to SharePoint for 160+ staff.',
  },
  {
    title: 'Support Engineer',
    company: 'Cloud Design Box',
    start: 2022,
    end: 2023,
    summary: 'Automated client onboarding for school SharePoint sites, cutting setup from days to hours.',
  },
  {
    title: '2nd Line IT Support',
    company: 'Askham Bryan College',
    start: 2019,
    end: 2022,
    summary: 'Ran the walk-up IT desk for 2,000+ students and 400 staff across five sites.',
  },
  {
    title: 'IT Analyst',
    company: 'Aviva',
    start: 2018,
    end: 2019,
    summary: 'First-line support for a global insurer, at high volume.',
  },
]
