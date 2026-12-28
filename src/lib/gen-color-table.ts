import type { CelebrationSource, FixedCelebration, LiturgicalColor } from '@/lib/liturgical-color'
import type { CalendarEntry, CalendarEntryData } from '@/lib/schema'
import { eachDayOfInterval, format } from 'date-fns'
import { generateLiturgicalCalendar } from '@/lib/gen-liturgical-calendar'
import {

  getLiturgicalDay,
} from '@/lib/liturgical-color'
import enSolemnities from '../../liturgical/en/celebrations/1_solemnity.json'
import enSaints from '../../liturgical/en/celebrations/2_saint.json'
import enMovable from '../../liturgical/en/celebrations/3_movable_celebrations.json'
import viSolemnities from '../../liturgical/vi/celebrations/1_solemnity.json'
import viSaints from '../../liturgical/vi/celebrations/2_saint.json'
import viMovable from '../../liturgical/vi/celebrations/3_movable_celebrations.json'

type Locale = 'en' | 'vi'

const DATA = {
  en: { saints: enSaints, slugs: [...enSolemnities, ...enMovable] },
  vi: { saints: viSaints, slugs: [...viSolemnities, ...viMovable] },
} as unknown as Record<
  Locale,
  { saints: CalendarEntry[], slugs: CalendarEntry[] }
>

const FIXED_NAMES: Record<FixedCelebration, Record<Locale, string>> = {
  holySaturday: { en: 'Holy Saturday', vi: 'Thứ Bảy Tuần Thánh' },
  christTheKing: {
    en: 'Our Lord Jesus Christ, King of the Universe',
    vi: 'Chúa Giêsu Kitô Vua Vũ Trụ',
  },
  motherOfTheChurch: {
    en: 'Mary, Mother of the Church',
    vi: 'Đức Maria, Mẹ Hội Thánh',
  },
  immaculateHeart: {
    en: 'The Immaculate Heart of Mary',
    vi: 'Trái Tim Vô Nhiễm Đức Mẹ',
  },
}

function isDayMass(entry: CalendarEntry) {
  return !String(entry.massType).includes('vigil')
}

function findName(source: CelebrationSource, locale: Locale, weekdayEntries: CalendarEntryData[]) {
  if (source.kind === 'fixed')
    return FIXED_NAMES[source.id][locale]

  const candidates
    = source.kind === 'sanctoral'
      ? DATA[locale].saints.filter(
          s => s.weekdayType === source.date && s.massType !== 'ordinary',
        )
      : source.kind === 'slug'
        ? DATA[locale].slugs.filter(s => s.slug === source.slug)
        : weekdayEntries

  const name = (candidates.find(isDayMass) ?? candidates[0])?.description ?? ''

  // Generated weekday names end with the Mass type and time of day
  return name.replace(/(?: \([^)]*\))+$/, '')
}

export type ColorTable = {
  names: Record<Locale, string[]>
  /** yyyy-MM-dd to [color, index into names]. */
  days: Record<string, [LiturgicalColor, number]>
}

export async function generateColorTable(fromYear: number, toYear: number): Promise<ColorTable> {
  const weekdays: Record<Locale, Map<string, CalendarEntryData[]>> = {
    en: new Map(),
    vi: new Map(),
  }

  for (const locale of ['en', 'vi'] as const) {
    // The liturgical year after `toYear` holds its Advent and Christmas days
    for (let year = fromYear; year <= toYear + 1; year += 1) {
      const entries = await generateLiturgicalCalendar(year, { locale })

      for (const entry of entries.filter(e => e.season !== '' && !e.slug)) {
        const list = weekdays[locale].get(entry.date) ?? []
        weekdays[locale].set(entry.date, [...list, entry])
      }
    }
  }

  const table: ColorTable = { names: { en: [], vi: [] }, days: {} }
  const indexes = new Map<string, number>()

  for (const date of eachDayOfInterval({
    start: new Date(fromYear, 0, 1),
    end: new Date(toYear, 11, 31),
  })) {
    const { color, source } = getLiturgicalDay(
      date.getFullYear(),
      date.getMonth() + 1,
      date.getDate(),
    )
    const key = format(date, 'dd/MM/yyyy')
    const en = findName(source, 'en', weekdays.en.get(key) ?? [])
    const vi = findName(source, 'vi', weekdays.vi.get(key) ?? [])
    const id = JSON.stringify([en, vi])

    let index = indexes.get(id)
    if (index === undefined) {
      index = table.names.en.push(en) - 1
      table.names.vi.push(vi)
      indexes.set(id, index)
    }

    table.days[format(date, 'yyyy-MM-dd')] = [color, index]
  }

  return table
}
