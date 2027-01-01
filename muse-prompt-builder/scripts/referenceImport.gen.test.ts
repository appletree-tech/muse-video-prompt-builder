import { it } from 'vitest'
import { writeFileSync } from 'node:fs'
import { referenceImportSchema } from '../src/engine/referenceImport'
it('generates public reference import schema from live catalogs', () => {
  writeFileSync(new URL('../public/reference-import.schema.json', import.meta.url), JSON.stringify(referenceImportSchema, null, 2) + '\n')
})
