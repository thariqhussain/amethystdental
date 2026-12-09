// Optional: copies the client's existing site photos into public/images so the new site does not depend on the old one.
// Run: npm run fetch-images   then set BASE = '/images/' in src/data/images.ts
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import { basename } from 'node:path'

const src = await readFile(new URL('../src/data/images.ts', import.meta.url), 'utf8')
const base = src.match(/const BASE = '([^']+)'/)[1]
const files = [...src.matchAll(/BASE \+ '([^']+)'/g)].map((m) => m[1])
const out = new URL('../public/images/', import.meta.url)
await mkdir(out, { recursive: true })

for (const f of files) {
  const res = await fetch(base + f)
  if (!res.ok) {
    console.error('failed', f, res.status)
    continue
  }
  await writeFile(new URL(basename(f), out), Buffer.from(await res.arrayBuffer()))
  console.log('saved', f)
}
