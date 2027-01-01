import { build } from 'esbuild'
import fs from 'node:fs'
const { metafile } = await build({
  entryPoints: ['index.js'],
  bundle: true,
  minify: true,
  splitting: true,
  format: 'esm',
  target: 'es2021',
  supported: { 'template-literal': false },
  metafile: true,
  outdir: '../editor',
})
let licenses = ''
const packages = new Set(
  Object.keys(metafile.inputs)
    .map((path) => path.match(/^node_modules\/(?:@[^/]+\/)?[^/]+/)?.[0])
    .filter(Boolean),
)
for (const p of packages) {
  const file = fs.readdirSync(p).find((f) => /^licen[sc]e/i.test(f))
  if (!file) throw Error('Missing license: ' + p)
  licenses +=
    p.slice(13) + '\n' + fs.readFileSync(p + '/' + file, 'utf8') + '\n\n'
}
fs.writeFileSync(
  '../editor/LICENSES.txt',
  licenses.trimEnd().replace(/[ \t]+$/gm, '') + '\n',
)
