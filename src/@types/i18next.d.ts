import type translation from '@/../locales/en/translation.json'
// import the original type declarations
import 'i18next'

declare module 'i18next' {
  // Extend CustomTypeOptions
  type CustomTypeOptions = {
    resources: {
      translation: typeof translation
    }
  }
}
