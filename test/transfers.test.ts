import { describe, expect, it } from 'vitest'
import { generateLiturgicalCalendar } from '@/lib/gen-liturgical-calendar'

async function datesOf(year: number, name: RegExp) {
  const calendar = await generateLiturgicalCalendar(year)
  const dates = calendar
    .filter(e => name.test(e.description) && e.date.endsWith(`/${year}`))
    .map(e => e.date)

  return [...new Set(dates)]
}

describe('transferred solemnities', () => {
  it.each([
    [2026, /St\. Joseph, (husband|Spouse)/, '19/03/2026'],
    [2028, /St\. Joseph, (husband|Spouse)/, '20/03/2028'],
    [2035, /St\. Joseph, (husband|Spouse)/, '17/03/2035'],
    [2026, /Immaculate Conception/, '08/12/2026'],
    [2024, /Immaculate Conception/, '09/12/2024'],
    [2024, /Annunciation/, '08/04/2024'],
    [2026, /Annunciation/, '25/03/2026'],
  ])('places %i %s on %s only', async (year, name, date) => {
    expect(await datesOf(year, name)).toEqual([date])
  })
})
