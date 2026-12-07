// ng-packagr only compiles files inside this package, so core's source is copied in before each build.
import { cpSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const from = fileURLToPath(new URL('../core/src', import.meta.url))
const to = fileURLToPath(new URL('./src/core', import.meta.url))
rmSync(to, { recursive: true, force: true })
cpSync(from, to, { recursive: true })
