import { NextResponse } from 'next/server';

// Simple server-side text extraction for TXT files only
export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    // Only handle TXT files on server-side
    if (!file.name.toLowerCase().endsWith('.txt')) {
      return NextResponse.json({ 
        error: 'Server-side parsing only supports TXT files. Please use client-side parsing for other formats.' 
      }, { status: 400 });
    }

    const text = await file.text();
    
    if (!text || text.trim().length === 0) {
      return NextResponse.json({ 
        error: 'No text content found in the file' 
      }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      rawText: text,
      message: 'TXT file processed successfully'
    });

  } catch (error) {
    console.error('Server parsing error:', error);
    return NextResponse.json({ 
      error: 'Failed to process file on server' 
    }, { status: 500 });
  }
}
