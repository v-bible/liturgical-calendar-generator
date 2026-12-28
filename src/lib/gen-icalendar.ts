import type { OptionsInput } from '@/lib/schema'
import { addSeconds, parse } from 'date-fns'
import ical from 'ical-generator'
import { DEFAULT_LOCALE } from '@/constants'
import { generateLiturgicalCalendar } from '@/lib/gen-liturgical-calendar'
import i18n from '@/lib/i18next/config'

async function genICalendar(year: number, options?: OptionsInput) {
  const liturgical = await generateLiturgicalCalendar(year, options)
  const t = i18n.getFixedT(options?.locale ?? DEFAULT_LOCALE)

  const calendar = ical({
    name: 'Liturgical Calendar',
    description: 'Readings for Weekdays and other Masses',
    prodId: {
      company: 'v-bible',
      product: 'v-bible',
      language: 'en',
    },
    source: 'https://github.com/v-bible/liturgical-calendar-generator',
    url: 'https://github.com/v-bible/liturgical-calendar-generator',
  })

  liturgical.forEach((data) => {
    const summary = data.description

    const weekOrder = data.weekOrder
      ? Number.isFinite(+data.weekOrder)
        ? t('weekOrder', { count: +data.weekOrder, ordinal: true })
        : t('weekOrder', { context: data.weekOrder })
      : null

    const massType = Array.isArray(data.massType)
      ? data.massType.map(mt => t('massType', { context: mt })).join(', ')
      : t('massType', { context: data.massType })

    const weekDayWeekOrder = weekOrder !== null && weekOrder !== ''
      ? t('weekDayWeekOrder', {
          tWeekDay: t('weekday', {
            context: data.weekday,
          }),
          tWeekOrder: weekOrder,
          count: 1,
        })
      : t('weeDayWeekOrder', {
          tWeekDay: t('weekday', {
            context: data.weekday,
          }),
          count: 0,
        })

    const season = data.season ? t('season', { context: data.season }) : null

    const descriptionLines = [
      t('description', {
        tWeekDayWeekOrder: weekDayWeekOrder,
        tSeason: season,
        tMassType: massType,
        tPeriodOfDay: t('periodOfDay', {
          context: data.periodOfDay,
        }),
        context: season !== null && season !== '' ? undefined : 'noSeason',
      }),

      data.yearCycle !== undefined && data.yearCycle !== ''
        ? `${t('yearCycle', {
          cycle: data.yearCycle,
        })}`
        : null,

      data.yearNumber !== undefined && data.yearNumber !== ''
        ? `${t('yearNumber', {
          count: +data.yearNumber,
        })}`
        : null,
      `${t('firstReading')}: ${String(data.firstReading)}`,
      `${t('psalm')}: ${String(data.psalm)}`,
      `${t('secondReading')}: ${String(data.secondReading)}`,
      data.thirdPsalm !== undefined && data.thirdPsalm !== '' ? `${t('thirdPsalm')}: ${String(data.thirdPsalm)}` : null,
      data.thirdReading !== undefined && data.thirdReading !== '' ? `${t('thirdReading')}: ${String(data.thirdReading)}` : null,
      data.fourthPsalm !== undefined && data.fourthPsalm !== '' ? `${t('fourthPsalm')}: ${String(data.fourthPsalm)}` : null,
      data.fourthReading !== undefined && data.fourthReading !== ''
        ? `${t('fourthReading')}: ${String(data.fourthReading)}`
        : null,
      data.fifthPsalm !== undefined && data.fifthPsalm !== '' ? `${t('fifthPsalm')}: ${String(data.fifthPsalm)}` : null,
      data.fifthReading !== undefined && data.fifthReading !== '' ? `${t('fifthReading')}: ${String(data.fifthReading)}` : null,
      data.sixthPsalm !== undefined && data.sixthPsalm !== '' ? `${t('sixthPsalm')}: ${String(data.sixthPsalm)}` : null,
      data.sixthReading !== undefined && data.sixthReading !== '' ? `${t('sixthReading')}: ${String(data.sixthReading)}` : null,
      data.seventhPsalm !== undefined && data.seventhPsalm !== '' ? `${t('seventhPsalm')}: ${String(data.seventhPsalm)}` : null,
      data.seventhReading !== undefined && data.seventhReading !== ''
        ? `${t('seventhReading')}: ${String(data.seventhReading)}`
        : null,
      data.eighthPsalm !== undefined && data.eighthPsalm !== '' ? `${t('eighthPsalm')}: ${String(data.eighthPsalm)}` : null,
      data.eighthReading !== undefined && data.eighthReading !== ''
        ? `${t('eighthReading')}: ${String(data.eighthReading)}`
        : null,
      `${t('gospel')}: ${String(data.gospel)}`,
    ]

    const descriptionHeader = descriptionLines.filter(Boolean).join('\n')

    calendar.createEvent({
      allDay: true,
      // NOTE: Add 1 second to avoid all-day event being on the previous day
      start: addSeconds(parse(data.date, 'dd/MM/yyyy', new Date()), 1),
      end: addSeconds(parse(data.date, 'dd/MM/yyyy', new Date()), 1),
      description: descriptionHeader,
      summary,
    })
  })

  return calendar
}

export { genICalendar }
