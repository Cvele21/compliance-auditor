import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { parseDocument } from '@/lib/parsers'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    // Check authentication
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { documentId } = await request.json()

    if (!documentId) {
      return NextResponse.json({ error: 'Document ID required' }, { status: 400 })
    }

    // Fetch document
    const { data: document, error: docError } = await supabase
      .from('documents')
      .select('*')
      .eq('id', documentId)
      .eq('user_id', user.id)
      .single()

    if (docError || !document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 })
    }

    // Update status to analyzing
    await supabase
      .from('documents')
      .update({ status: 'analyzing' })
      .eq('id', documentId)

    // Download file from storage
    const { data: fileData, error: downloadError } = await supabase.storage
      .from('documents')
      .download(document.file_path)

    if (downloadError || !fileData) {
      await supabase
        .from('documents')
        .update({ status: 'failed' })
        .eq('id', documentId)
      return NextResponse.json({ error: 'Failed to download file' }, { status: 500 })
    }

    // Parse document content
    const buffer = Buffer.from(await fileData.arrayBuffer())
    let textContent: string
    try {
      textContent = await parseDocument(buffer, document.file_type)
    } catch (parseError) {
      await supabase
        .from('documents')
        .update({ status: 'failed' })
        .eq('id', documentId)
      return NextResponse.json({ error: 'Failed to parse document' }, { status: 500 })
    }

    // Trigger AI analysis (async)
    fetch(`${request.nextUrl.origin}/api/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': request.headers.get('cookie') || '',
      },
      body: JSON.stringify({
        documentId: document.id,
        content: textContent,
      }),
    }).catch((error) => {
      console.error('Failed to trigger analysis:', error)
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Reanalyze error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
