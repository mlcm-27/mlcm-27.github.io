export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')
export const routes = {
  '': 'Home',
  register: 'Registration',
  program: 'Program',
  'live-hub': 'Live Hub',
  travel: 'Travel',
  legacy: 'Past meetings',
}
export type Route = keyof typeof routes
export const dates = 'June 21–24, 2027'
export const location = 'Santa Fe, NM'
export const contact = 'org@mlcm.science'
export const conference = 'Machine Learning in Chemistry and Materials'
