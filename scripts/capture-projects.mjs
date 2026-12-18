
import { chromium } from 'playwright'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { projects } from '../src/projects.js'

await mkdir('public/showcase', { recursive: true })

const browser = await chromium.launch({
  headless: true,
})

const context = await browser.newContext({
  viewport: {
    width: 1440,
    height: 900,
  },
  deviceScaleFactor: 1,
  colorScheme: 'dark',
})

try {
  for (const project of projects) {
    const page = await context.newPage()

    try {
      console.log(`Capturing ${project.title}...`)

      const response = await page.goto(project.url, {
        waitUntil: 'domcontentloaded',
        timeout: 90000,
      })

      if (response && response.status() >= 400) {
        throw new Error(`HTTP ${response.status()}`)
      }

      await page.waitForLoadState('networkidle', {
        timeout: 15000,
      }).catch(() => {})

      await page.evaluate(async () => {
        await document.fonts.ready
      })

      await page.waitForTimeout(4000)

      const screenshot = await page.screenshot({
        type: 'png',
        fullPage: false,
        animations: 'disabled',
      })

      await sharp(screenshot)
        .resize({
          width: 1280,
          withoutEnlargement: true,
        })
        .webp({
          quality: 85,
        })
        .toFile(`public/showcase/${project.id}.webp`)

      console.log(`✓ Saved ${project.id}.webp`)
    } catch (error) {
      console.error(
        `✗ ${project.title}: ${error.message}`
      )
    } finally {
      await page.close()
    }
  }
} finally {
  await browser.close()
}

console.log('Screenshot capture complete.')
