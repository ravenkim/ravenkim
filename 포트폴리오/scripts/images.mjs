// 포트폴리오 캡처 변환
//   node scripts/images.mjs          images/<폴더>/ 에 넣은 png·jpg → 같은 이름의 WebP(가로 최대 1600px)
//   node scripts/images.mjs --print  WebP → PDF용 JPEG 사본(.print-images/, export-pdf.sh가 호출)
// sharp가 필요합니다: 포트폴리오 폴더에서 npm install
import { createRequire } from 'node:module'
import { readdir, mkdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(DIR, 'images')

let sharp
for (const base of [DIR, process.env.SHARP_FROM].filter(Boolean)) {
  try { sharp = createRequire(path.join(base, 'package.json'))('sharp'); break } catch {}
}
if (!sharp) { console.error('sharp를 찾지 못했습니다. 포트폴리오 폴더에서 npm install 후 다시 실행하세요.'); process.exit(1) }

const each = async fn => {
  for (const slug of await readdir(OUT)) {
    const dir = path.join(OUT, slug)
    if (!(await stat(dir)).isDirectory()) continue
    for (const f of await readdir(dir)) await fn(slug, dir, f)
  }
}

// Chrome은 WebP를 PDF에 무손실로 다시 넣어 파일이 커지지만, JPEG는 그대로 넣는다
if (process.argv.includes('--print')) {
  const PRINT = path.join(DIR, '.print-images')
  await each(async (slug, dir, f) => {
    if (!f.endsWith('.webp')) return
    const dest = path.join(PRINT, slug, f.replace(/\.webp$/, '.jpg'))
    await mkdir(path.dirname(dest), { recursive: true })
    await sharp(path.join(dir, f)).resize({ width: 1200, withoutEnlargement: true }).flatten({ background: '#ffffff' }).jpeg({ quality: 72, mozjpeg: true }).toFile(dest)
  })
  console.log('PDF용 이미지: .print-images/')
  process.exit(0)
}

await each(async (slug, dir, f) => {
  if (!/\.(png|jpe?g)$/i.test(f)) return
  const dest = path.join(dir, f.replace(/\.(png|jpe?g)$/i, '.webp'))
  const info = await sharp(path.join(dir, f)).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toFile(dest)
  console.log(`${path.relative(DIR, dest)}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`)
})
