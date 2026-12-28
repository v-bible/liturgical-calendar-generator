import { addDays, getDay } from 'date-fns'

/** St Joseph moves off Holy Week and Sundays of Lent. */
export function saintJosephDate(year: number, easter: Date) {
  const march19 = new Date(year, 2, 19)
  const palmSunday = addDays(easter, -7)

  if (march19 >= palmSunday)
    return addDays(palmSunday, -1)
  return getDay(march19) === 0 ? addDays(march19, 1) : march19
}

/** The Annunciation moves past Holy Week and the Easter octave. */
export function annunciationDate(year: number, easter: Date) {
  const march25 = new Date(year, 2, 25)

  if (march25 >= addDays(easter, -7) && march25 <= addDays(easter, 7))
    return addDays(easter, 8)
  return getDay(march25) === 0 ? addDays(march25, 1) : march25
}

/** The Immaculate Conception moves to Monday when 8 December is a Sunday. */
export function immaculateConceptionDate(year: number) {
  const december8 = new Date(year, 11, 8)

  return getDay(december8) === 0 ? addDays(december8, 1) : december8
}
