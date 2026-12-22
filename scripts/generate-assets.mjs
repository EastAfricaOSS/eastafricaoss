import { resolve } from 'node:path'
import sharp from 'sharp'

const projectRoot = resolve(import.meta.dirname, '..')

export async function generatePerformanceAssets() {
  for (const [source, width, height] of [
    ['open.jfif', 642, 350],
    ['open1.jfif', 638, 480],
    ['open2.jfif', 547, 365]
  ]) {
    await sharp(resolve(projectRoot, 'public', source))
      .resize({ width, height, fit: 'cover' })
      .webp({ quality: 78, effort: 5 })
      .toFile(resolve(projectRoot, 'public', source.replace('.jfif', '.webp')))
  }
}
