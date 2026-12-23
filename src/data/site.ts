export const GITHUB_URL = 'https://github.com/A-Wheeto'
export const LINKEDIN_URL = 'https://uk.linkedin.com/in/adam-wheatley-643810195'

export const CONTACT_EMAIL = 'adamwheatley7@gmail.com'

// First role in tech (IT Analyst at Aviva). Used to work out "years in tech".
export const CAREER_START = new Date('2018-11-01')

export function yearsSince(start: Date, now = new Date()): number {
  const years = now.getFullYear() - start.getFullYear()
  const beforeAnniversary =
    now.getMonth() < start.getMonth() ||
    (now.getMonth() === start.getMonth() && now.getDate() < start.getDate())
  return beforeAnniversary ? years - 1 : years
}
