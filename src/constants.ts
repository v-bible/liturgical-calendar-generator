import { join } from 'node:path'
import { PACKAGE_ROOT } from '@/lib/package-root'

export const OUTPUT_BASE_DIR = './output'
export const DEFAULT_OUTPUT_FORMAT = 'json'

export const DEFAULT_IS_EPIPHANY_ON_6TH_JAN = false
export const DEFAULT_IS_ASCENSION_OF_THE_LORD_ON_40TH = false
export const FETCH_REMOTE_DEFAULT = false

export const BASE_LITURGICAL_DATA_PATH = join(PACKAGE_ROOT, 'liturgical')
export const REMOTE_LITURGICAL_DATA_PATH
  = 'https://raw.githubusercontent.com/v-bible/liturgical-calendar-generator/refs/heads/main/liturgical'

export const DEFAULT_LOCALE = 'en'
export const SUPPORT_LNG = ['en', 'vi'] as const
export const FALLBACK_LNG = ['en', 'vi'] as const
