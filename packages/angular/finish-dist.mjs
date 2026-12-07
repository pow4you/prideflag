// The source package.json points into dist/ so the package installs from packages/angular like the
// others. ng-packagr copies its "files" field into dist/package.json, where it would be wrong.
// (ng-packagr also warns that it overrides the "." export inside dist/; that is intended.)
import { readFileSync, writeFileSync } from 'node:fs'

const path = new URL('./dist/package.json', import.meta.url)
const pkg = JSON.parse(readFileSync(path, 'utf8'))
delete pkg.files
writeFileSync(path, JSON.stringify(pkg, null, 2) + '\n')
