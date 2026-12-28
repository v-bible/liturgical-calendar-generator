import { describe, expect, it } from 'vitest'
import { getLiturgicalDay, SANCTORAL } from '@/lib/liturgical-color'
import saints from '../liturgical/en/celebrations/2_saint.json'

function color(iso: string) {
  const [year, month, day] = iso.split('-').map(Number)
  return getLiturgicalDay(year!, month!, day!).color
}

describe('getLiturgicalDay', () => {
  it.each([
    ['2026-02-18', 'violet', 'Ash Wednesday'],
    ['2026-03-15', 'rose', 'Laetare Sunday'],
    ['2026-03-29', 'red', 'Palm Sunday'],
    ['2026-04-02', 'white', 'Holy Thursday'],
    ['2026-04-03', 'red', 'Good Friday'],
    ['2026-04-05', 'white', 'Easter'],
    ['2026-05-24', 'red', 'Pentecost'],
    ['2026-05-25', 'white', 'Mary, Mother of the Church'],
    ['2026-06-29', 'red', 'Peter and Paul'],
    ['2026-07-14', 'green', 'ordinary weekday'],
    ['2026-09-14', 'red', 'Exaltation of the Cross'],
    ['2026-11-02', 'violet', 'All Souls'],
    ['2026-11-29', 'violet', 'first Sunday of Advent'],
    ['2026-11-22', 'white', 'Christ the King'],
    ['2027-06-05', 'white', 'Immaculate Heart on a martyr memorial'],
    ['2026-12-13', 'rose', 'Gaudete Sunday outranks Saint Lucy'],
    ['2026-12-25', 'white', 'Christmas'],
    ['2026-12-26', 'red', 'Saint Stephen'],
    ['2026-12-27', 'white', 'Holy Family outranks Saint John'],
    ['2026-12-28', 'red', 'Holy Innocents'],
    ['2027-01-12', 'green', 'after the Baptism of the Lord'],
    ['2027-12-13', 'red', 'Saint Lucy on an Advent weekday'],
    ['2027-12-20', 'violet', 'late Advent weekday'],
    ['2027-03-07', 'rose', 'Laetare Sunday'],
    ['2029-12-09', 'violet', 'Advent Sunday keeps its color'],
  ])('%s is %s: %s', (date, expected) => {
    expect(color(date)).toBe(expected)
  })

  it('moves the Immaculate Conception off an Advent Sunday', () => {
    expect(color('2024-12-09')).toBe('white')
  })

  it('keeps an optional memorial in the season color', () => {
    expect(color('2026-07-20')).toBe('green')
  })

  it('has a color rule for every obligatory celebration in the data', () => {
    const missing = saints
      .filter(s => s.massType !== 'ordinary' && !Array.isArray(s.massType))
      .map(s => s.weekdayType)
      .filter(
        date =>
          !SANCTORAL[date]
          && !['19/03', '25/03', '02/11', '08/12'].includes(date),
      )

    expect(missing).toEqual([])
  })
})
