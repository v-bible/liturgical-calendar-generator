import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

function findPackageRoot(from: string): string {
  return existsSync(join(from, 'package.json')) || dirname(from) === from
    ? from
    : findPackageRoot(dirname(from))
}

/** Directory that holds the bundled data and translations. */
export const PACKAGE_ROOT = findPackageRoot(
  dirname(fileURLToPath(import.meta.url)),
)
