import { addDays, differenceInCalendarDays, getDay } from 'date-fns'
import { easterDate } from '@/lib/gen-liturgical-calendar'
import {
  annunciationDate,
  immaculateConceptionDate,
  saintJosephDate,
} from '@/lib/transfers'

export type LiturgicalColor = 'green' | 'violet' | 'white' | 'red' | 'rose'

export type CelebrationRank = 'solemnity' | 'feast' | 'memorial'

/** Where the name of the day's celebration comes from. */
export type CelebrationSource
  = | { kind: 'sanctoral', date: string }
    | { kind: 'slug', slug: string }
    | { kind: 'weekday' }
    | { kind: 'fixed', id: FixedCelebration }

export type FixedCelebration
  = | 'holySaturday'
    | 'christTheKing'
    | 'motherOfTheChurch'
    | 'immaculateHeart'

export type LiturgicalDay = {
  color: LiturgicalColor
  source: CelebrationSource
}

type Saint = {
  rank: CelebrationRank
  color: LiturgicalColor
  ofTheLord?: true
}

const white = (rank: CelebrationRank): Saint => ({ rank, color: 'white' })
const red = (rank: CelebrationRank): Saint => ({ rank, color: 'red' })

/**
 * Celebrations on fixed dates that change the color of the day, keyed by
 * dd/MM. Optional memorials are left out on purpose.
 */
const SANCTORAL: Record<string, Saint> = {
  '02/01': white('memorial'),
  '17/01': white('memorial'),
  '21/01': red('memorial'),
  '24/01': white('memorial'),
  '25/01': white('feast'),
  '26/01': white('memorial'),
  '28/01': white('memorial'),
  '31/01': white('memorial'),
  '02/02': { rank: 'feast', color: 'white', ofTheLord: true },
  '05/02': red('memorial'),
  '06/02': red('memorial'),
  '10/02': white('memorial'),
  '14/02': white('memorial'),
  '22/02': white('feast'),
  '23/02': red('memorial'),
  '07/03': red('memorial'),
  '07/04': white('memorial'),
  '11/04': red('memorial'),
  '25/04': red('feast'),
  '29/04': white('memorial'),
  '02/05': white('memorial'),
  '03/05': red('feast'),
  '14/05': red('feast'),
  '26/05': white('memorial'),
  '31/05': white('feast'),
  '01/06': red('memorial'),
  '03/06': red('memorial'),
  '05/06': red('memorial'),
  '11/06': red('memorial'),
  '13/06': white('memorial'),
  '21/06': white('memorial'),
  '24/06': white('solemnity'),
  '28/06': red('memorial'),
  '29/06': red('solemnity'),
  '03/07': red('feast'),
  '11/07': white('memorial'),
  '15/07': white('memorial'),
  '22/07': white('feast'),
  '25/07': red('feast'),
  '26/07': white('memorial'),
  '29/07': white('memorial'),
  '31/07': white('memorial'),
  '01/08': white('memorial'),
  '04/08': white('memorial'),
  '06/08': { rank: 'feast', color: 'white', ofTheLord: true },
  '08/08': white('memorial'),
  '10/08': red('feast'),
  '11/08': white('memorial'),
  '14/08': red('memorial'),
  '15/08': white('solemnity'),
  '20/08': white('memorial'),
  '21/08': white('memorial'),
  '22/08': white('memorial'),
  '24/08': red('feast'),
  '27/08': white('memorial'),
  '28/08': white('memorial'),
  '29/08': red('memorial'),
  '03/09': white('memorial'),
  '08/09': white('feast'),
  '13/09': white('memorial'),
  '14/09': { rank: 'feast', color: 'red', ofTheLord: true },
  '15/09': white('memorial'),
  '16/09': red('memorial'),
  '20/09': red('memorial'),
  '21/09': red('feast'),
  '23/09': white('memorial'),
  '27/09': white('memorial'),
  '29/09': white('feast'),
  '30/09': white('memorial'),
  '01/10': white('memorial'),
  '02/10': white('memorial'),
  '04/10': white('memorial'),
  '07/10': white('memorial'),
  '15/10': white('memorial'),
  '17/10': red('memorial'),
  '18/10': red('feast'),
  '28/10': red('feast'),
  '01/11': white('solemnity'),
  '04/11': white('memorial'),
  '09/11': { rank: 'feast', color: 'white', ofTheLord: true },
  '10/11': white('memorial'),
  '11/11': white('memorial'),
  '12/11': red('memorial'),
  '17/11': white('memorial'),
  '21/11': white('memorial'),
  '22/11': red('memorial'),
  '24/11': red('memorial'),
  '30/11': red('feast'),
  '03/12': white('memorial'),
  '07/12': white('memorial'),
  '13/12': red('memorial'),
  '14/12': white('memorial'),
  '26/12': red('feast'),
  '27/12': white('feast'),
  '28/12': red('feast'),
}

function slug(color: LiturgicalColor, id: string): LiturgicalDay {
  return {
    color,
    source: { kind: 'slug', slug: id },
  }
}

function season(color: LiturgicalColor): LiturgicalDay {
  return {
    color,
    source: { kind: 'weekday' },
  }
}

function fixed(color: LiturgicalColor, id: FixedCelebration): LiturgicalDay {
  return { color, source: { kind: 'fixed', id } }
}

function sanctoral(color: LiturgicalColor, date: string): LiturgicalDay {
  return {
    color,
    source: { kind: 'sanctoral', date },
  }
}

function firstSundayOfAdvent(year: number) {
  const earliest = new Date(year, 10, 27)
  return addDays(earliest, (7 - getDay(earliest)) % 7)
}

/**
 * Color and celebration of a calendar day in the Roman Rite, with Epiphany,
 * Ascension and Corpus Christi celebrated on Sunday.
 * Months run from 1 to 12.
 */
export function getLiturgicalDay(year: number, month: number, day: number): LiturgicalDay {
  const date = new Date(year, month - 1, day)
  const key = `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`
  const isSunday = getDay(date) === 0

  const easter = easterDate(year)
  const fromEaster = differenceInCalendarDays(date, easter)
  const advent1 = firstSundayOfAdvent(year)
  const fromAdvent = differenceInCalendarDays(date, advent1)
  const isAdvent = fromAdvent >= 0 && (month === 11 || day < 25)

  // Sunday between 2 and 8 January
  const jan2 = new Date(year, 0, 2)
  const epiphany = addDays(jan2, (7 - getDay(jan2)) % 7)
  const baptism = addDays(epiphany, epiphany.getDate() >= 7 ? 1 : 7)
  const isChristmasSeason
    = (month === 12 && day >= 25) || (month === 1 && date <= baptism)
  const isLent = fromEaster >= -46 && fromEaster < 0
  const isEasterSeason = fromEaster >= 0 && fromEaster <= 49

  if (fromEaster === -7)
    return slug('red', 'palmSunday')
  if (fromEaster === -46)
    return slug('violet', 'ashWednesday')
  if (fromEaster === -3)
    return slug('white', 'holyThursday')
  if (fromEaster === -2)
    return slug('red', 'goodFriday')
  if (fromEaster === -1)
    return fixed('violet', 'holySaturday')
  if (fromEaster === 0)
    return slug('white', 'easter')
  if (fromEaster === 49)
    return slug('red', 'pentecost')
  if (fromEaster === 42)
    return slug('white', 'ascensionOfTheLord')
  if (fromEaster > -7 && fromEaster < 0)
    return season('violet')
  if (fromEaster > 0 && fromEaster <= 7)
    return season('white')

  if (month === 12 && day === 25)
    return slug('white', 'nativityOfTheLord')
  if (month === 1 && day === 1)
    return slug('white', 'maryMotherOfGod')
  if (date.getTime() === epiphany.getTime())
    return slug('white', 'theEpiphanyOfTheLord')
  if (date.getTime() === baptism.getTime())
    return slug('white', 'baptismOfTheLord')

  if (isSunday && isAdvent)
    return season(fromAdvent === 14 ? 'rose' : 'violet')
  if (isSunday && isLent)
    return season(fromEaster === -21 ? 'rose' : 'violet')
  if (isSunday && isEasterSeason)
    return season('white')

  // Last Sunday before Advent
  if (fromAdvent === -7)
    return fixed('white', 'christTheKing')

  if (key === '02/11')
    return sanctoral('violet', key)

  if (fromEaster === 56)
    return slug('white', 'trinitySunday')
  if (fromEaster === 63)
    return slug('white', 'bodyAndBloodOfChrist')
  if (fromEaster === 68)
    return slug('white', 'sacredHeart')

  const isOn = (other: Date) => date.getTime() === other.getTime()

  if (isOn(saintJosephDate(year, easter)))
    return sanctoral('white', '19/03')
  if (isOn(annunciationDate(year, easter)))
    return slug('white', 'annunciationOfTheLord')
  if (isOn(immaculateConceptionDate(year)))
    return sanctoral('white', '08/12')

  // Holy Family: Sunday after Christmas, or 30 December
  const christmasIsSunday = getDay(new Date(year, 11, 25)) === 0
  if (month === 12 && (christmasIsSunday ? day === 30 : day > 25 && isSunday))
    return slug('white', 'theHolyFamily')

  const saint = key === '19/03' || key === '08/12' ? undefined : SANCTORAL[key]

  if (saint?.rank === 'solemnity')
    return sanctoral(saint.color, key)
  if (saint?.ofTheLord)
    return sanctoral(saint.color, key)

  if (isSunday)
    return season(isChristmasSeason ? 'white' : 'green')

  if (fromEaster === 50)
    return fixed('white', 'motherOfTheChurch')

  if (saint?.rank === 'feast')
    return sanctoral(saint.color, key)

  const isPrivileged
    = isLent
      || (month === 12 && day >= 17 && day <= 24)
      || (month === 12 && day > 25)

  if (fromEaster === 69)
    return fixed('white', 'immaculateHeart')

  if (saint && !isPrivileged)
    return sanctoral(saint.color, key)

  if (isAdvent || isLent)
    return season('violet')
  if (isChristmasSeason || isEasterSeason)
    return season('white')
  return season('green')
}

export { SANCTORAL }
