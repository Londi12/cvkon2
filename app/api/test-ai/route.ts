import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const results: any = {
      environment: {
        hasHfKey: !!process.env.HUGGINGFACE_API_KEY,
        hasGeminiKey: !!process.env.GEMINI_API_KEY,
        hfKeyLength: process.env.HUGGINGFACE_API_KEY?.length || 0,
        geminiKeyLength: process.env.GEMINI_API_KEY?.length || 0
      }
    }

    // Test Hugging Face
    if (process.env.HUGGINGFACE_API_KEY) {
      try {
        const hfResponse = await fetch(
          'https://api-inference.huggingface.co/models/sentence-transformers/all-MiniLM-L6-v2',
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              inputs: {
                source_sentence: "Test sentence",
                sentences: ["Another test sentence"]
              }
            })
          }
        )
        
        const hfResult = await hfResponse.json()
        results.huggingFace = {
          status: hfResponse.ok ? 'working' : 'failed',
          statusCode: hfResponse.status,
          result: hfResult
        }
      } catch (error) {
        results.huggingFace = {
          status: 'error',
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      }
    }

    // Test Gemini
    if (process.env.GEMINI_API_KEY) {
      try {
        const geminiResponse = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{
                parts: [{ text: "Say 'AI is working' in 3 words" }]
              }]
            })
          }
        )

        const geminiResult = await geminiResponse.json()
        results.gemini = {
          status: geminiResponse.ok ? 'working' : 'failed',
          statusCode: geminiResponse.status,
          result: geminiResult
        }
      } catch (error) {
        results.gemini = {
          status: 'error',
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      }
    }

    return NextResponse.json(results)
  } catch (error) {
    return NextResponse.json({
      error: 'Test failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}