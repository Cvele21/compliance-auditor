export async function parseText(buffer: Buffer): Promise<string> {
  try {
    return buffer.toString('utf-8')
  } catch (error) {
    console.error('Error parsing text file:', error)
    throw new Error('Failed to parse text document')
  }
}
