import puppeteer from 'puppeteer-core'

// TODO: read URL and pageRanges from command line args!

const url = 'http://localhost:5511/iiif-partnership?print'
const outputPath = 'allmaps-iiif-partnership.pdf'

const browser = await puppeteer.launch({
  executablePath:
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true
})

try {
  const page = await browser.newPage()

  console.log(`Navigating to ${url}...`)
  await page.goto(url, {
    waitUntil: 'networkidle0'
  })

  console.log(`Printing to PDF: ${outputPath}`)
  await page.pdf({
    path: outputPath,
    pageRanges: '1-3',
    printBackground: true,
    preferCSSPageSize: true,
    margin: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    },
    displayHeaderFooter: false
  })

  console.log(`✓ PDF saved successfully to ${outputPath}`)
} catch (error) {
  console.error('Error:', error)
} finally {
  await browser.close()
}
