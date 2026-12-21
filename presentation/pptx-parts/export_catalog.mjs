// section-catalog.ts → catalog.src.json (본문·결론 파츠의 용도·칸 수·글자 한도·샘플 데이터)
import {build} from 'esbuild'
import {writeFileSync, rmSync} from 'node:fs'
import {pathToFileURL, fileURLToPath} from 'node:url'
import path from 'node:path'
const here = path.dirname(fileURLToPath(import.meta.url))
const out = path.join(here, '.catalog.tmp.mjs')
await build({entryPoints: [path.join(here, '../../src/presentation/sections/section-catalog.ts')], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error'})
const m = await import(pathToFileURL(out).href)
rmSync(out)
const pick = (e) => ({id: e.id, name: e.name, shape: e.shape, slot: e.slot, fitsHalf: e.fitsHalf, purpose: e.purpose, slots: e.slots, limits: e.limits, fromDraft: e.fromDraft, height: e.height, sample: e.sample})
const all = [...m.sectionCatalog, ...(m.closingCatalog ?? [])].map(pick)
writeFileSync(path.join(here, 'catalog.src.json'), JSON.stringify({themes: m.sectionThemes, parts: all}, null, 1))
console.log('parts', all.length, Object.keys(m).join(','))

// slide-templates.ts → templates.src.json (표지·목차·마무리 템플릿 정의 + 샘플 데이터)
const out2 = path.join(here, '.tpl.tmp.mjs')
await build({entryPoints: [path.join(here, '../../src/presentation/templates/slide-templates.ts')], bundle: true, format: 'esm', platform: 'node', outfile: out2, logLevel: 'error'})
const t = await import(pathToFileURL(out2).href)
rmSync(out2)
writeFileSync(path.join(here, 'templates.src.json'), JSON.stringify({templates: t.slideTemplates, samples: {cover: t.sampleCover, toc: t.sampleToc, tocArrow: t.sampleArrowToc, closing: t.sampleClosing}}, null, 1))
console.log('templates', t.slideTemplates.length)
