import { tmpdir } from 'node:os'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { genICalendar } from '@/lib/gen-icalendar'
import { generateLiturgicalCalendar } from '@/lib/gen-liturgical-calendar'

afterEach(() => vi.restoreAllMocks())

async function weekday(locale: string) {
  const calendar = await generateLiturgicalCalendar(2027, { locale })

  return calendar.find(e => e.date === '12/01/2027' && e.season !== '')
    ?.description
}

describe('generateLiturgicalCalendar', () => {
  it('keeps the language of each concurrent call', async () => {
    const [vietnamese, english] = await Promise.all([
      weekday('vi'),
      weekday('en'),
    ])

    expect(vietnamese).toContain('Mùa Thường Niên')
    expect(english).toContain('Ordinary Time')
  })

  it('finds the bundled data from any working directory', async () => {
    vi.spyOn(process, 'cwd').mockReturnValue(tmpdir())

    await expect(generateLiturgicalCalendar(2027)).resolves.not.toHaveLength(0)
  })

  it('writes iCalendar descriptions in the requested language', async () => {
    const [calendar] = await Promise.all([
      genICalendar(2027, { locale: 'vi' }),
      weekday('en'),
    ])

    expect(calendar.toString()).toContain('Phúc Âm')
  })
})
