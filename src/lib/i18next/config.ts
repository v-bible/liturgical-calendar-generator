import type { ChainedBackendOptions } from 'i18next-chained-backend'
import { join } from 'node:path'
import process from 'node:process'
import i18n from 'i18next'
import Backend from 'i18next-chained-backend'
import FileSystemBackend from 'i18next-fs-backend'
import intervalPlural from 'i18next-intervalplural-postprocessor'
import { FALLBACK_LNG, SUPPORT_LNG } from '@/constants'
import { PACKAGE_ROOT } from '@/lib/package-root'
import 'intl-pluralrules'

/** Resolves once every language and formatter is ready. */
export const i18nReady = (async () => {
  await i18n
    .use(Backend)
    .use(intervalPlural)
    .init<ChainedBackendOptions>({
      // NOTE: Do not set because language detector won't work
      // lng: defaultLang,
      supportedLngs: SUPPORT_LNG,
      preload: [...SUPPORT_LNG],
      fallbackLng: FALLBACK_LNG,
      debug: process.env.NODE_ENV === 'development',
      ns: ['translation'],
      defaultNS: 'translation',

      backend: {
        backends: [FileSystemBackend],
        backendOptions: [
          {
            loadPath: join(PACKAGE_ROOT, 'locales/{{lng}}/{{ns}}.json'),
          },
        ],
      },

      interpolation: {
        escapeValue: false, // not needed for react as it escapes by default
      },
    })

  i18n.services.formatter!.add('lowercase', (value: string) => {
    return value.toLowerCase()
  })

  i18n.services.formatter!.add('uppercase', (value: string) => {
    return value.toUpperCase()
  })

  i18n.services.formatter!.add('capitalize', (value: string) => {
    return value.charAt(0).toUpperCase() + value.slice(1)
  })

  i18n.services.formatter!.add('titlecase', (value: string) => {
    return value
      .toLowerCase()
      .split(' ')
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  })
})()

export default i18n
