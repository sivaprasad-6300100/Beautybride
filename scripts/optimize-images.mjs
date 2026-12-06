import sharp from 'sharp'
import { readdirSync } from 'fs'

const dir = 'public/images'
for (const f of readdirSync(dir).filter((f) => f.endsWith('.png'))) {
  await sharp(`${dir}/${f}`)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(`${dir}/${f.replace('.png', '.webp')}`)
}