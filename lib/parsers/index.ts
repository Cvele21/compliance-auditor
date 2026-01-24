import { parsePDF } from './pdf-parser'
import { parseDOCX } from './docx-parser'
import { parseText } from './text-parser'

export async function parseDocument(buffer: Buffer, fileType: string): Promise<string> {
  switch (fileType) {
    case 'application/pdf':
      return parsePDF(buffer)
    case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
      return parseDOCX(buffer)
    case 'text/plain':
      return parseText(buffer)
    default:
      throw new Error(`Unsupported file type: ${fileType}`)
  }
}

export { parsePDF, parseDOCX, parseText }
