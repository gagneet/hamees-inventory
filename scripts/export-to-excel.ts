import * as fs from 'fs'
import * as path from 'path'
import { createPrismaClient } from '../lib/prisma-client'
import { buildExportWorkbook } from '../lib/excel-export'

// Writes the bulk-upload workbook (all tables + README) to exports/. The app's
// "Download template" button builds the same workbook in-process.
async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL environment variable is required')
  }
  const prisma = createPrismaClient()
  try {
    const buffer = await buildExportWorkbook(prisma)
    const outputDir = path.join(process.cwd(), 'exports')
    fs.mkdirSync(outputDir, { recursive: true })
    const filepath = path.join(outputDir, `hamees-inventory-export-${new Date().toISOString().split('T')[0]}.xlsx`)
    fs.writeFileSync(filepath, buffer)
    console.log(`Export complete: ${filepath}`)
  } finally {
    await prisma.$disconnect()
  }
}

main().catch(error => {
  console.error('Export failed:', error)
  process.exit(1)
})
