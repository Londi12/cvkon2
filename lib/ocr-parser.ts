// OCR parsing for images only
import { createWorker } from 'tesseract.js';

export async function extractTextWithOCR(file: File): Promise<{
  success: boolean;
  text?: string;
  confidence?: number;
  error?: string;
}> {
  let worker: any = null;
  
  try {
    // Only process image files
    if (!file.type.startsWith('image/')) {
      return {
        success: false,
        error: 'OCR only supports image files (JPG, PNG, etc.)'
      };
    }
    
    console.log('Starting OCR extraction with Tesseract.js');
    
    // Create Tesseract worker
    worker = await createWorker('eng');
    
    // Perform OCR on the image
    const { data } = await worker.recognize(file);
    
    console.log('OCR completed:', {
      confidence: data.confidence,
      textLength: data.text?.length || 0
    });
    
    if (!data.text || data.text.trim().length === 0) {
      return {
        success: false,
        error: 'No text found in the image'
      };
    }
    
    return {
      success: true,
      text: data.text.trim(),
      confidence: data.confidence
    };
    
  } catch (error) {
    console.error('OCR extraction failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'OCR processing failed'
    };
  } finally {
    if (worker) {
      await worker.terminate();
    }
  }
}