import { describe, it, expect } from 'vitest'
import writeXlsxFile from 'write-excel-file/node'
import { parseExcelFile } from '@/lib/excel-upload'

// The template writer (lib/excel-export.ts) and the upload parser must agree on layout:
// optional "NOTE:" row + blank row, then the header row, then data.
describe('Excel template round trip', () => {
  it('parses a sheet with a notes row and reports real spreadsheet row numbers', async () => {
    const buffer = await writeXlsxFile([
      {
        sheet: '5. Customers',
        data: [
          [{ value: 'NOTE: test notes', fontWeight: 'bold' }],
          [],
          ['ID', 'Name', 'Phone', 'Active', 'City'],
          ['c1', 'Asha', '+919812345678', true, 'Amritsar'],
          [null, null, null, null, null],
          ['c2', '', '+919812345679', 'false', null],
        ],
      },
      { sheet: 'README', data: [['ignored']] },
    ]).toBuffer()

    const [sheet] = await parseExcelFile(buffer)
    expect(sheet.tableName).toBe('Customer')
    expect(sheet.rows).toEqual([
      expect.objectContaining({ id: 'c1', name: 'Asha', phone: '+919812345678', active: true, city: 'Amritsar' }),
    ])
    // Row 6 in Excel: empty name fails validation; the blank row 5 is skipped silently
    expect(sheet.errors).toHaveLength(1)
    expect(sheet.errors[0].row).toBe(6)
  })

  it('parses a sheet without a notes row', async () => {
    const buffer = await writeXlsxFile([
      { sheet: '5. Customers', data: [['Name', 'Phone'], ['Ravi', '+919812345670']] },
    ]).toBuffer()
    const [sheet] = await parseExcelFile(buffer)
    expect(sheet.rows).toEqual([expect.objectContaining({ name: 'Ravi', active: true })])
    expect(sheet.errors).toEqual([])
  })
})
