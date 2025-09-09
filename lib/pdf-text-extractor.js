// Server-side PDF text extraction
let pdf;
try {
  pdf = require('pdf-parse');
} catch (e) {
  console.error('pdf-parse not available:', e.message);
}

async function extractTextFromPDF(buffer) {
  try {
    console.log('Starting PDF parsing, buffer size:', buffer?.length);
    
    if (!buffer || buffer.length === 0) {
      return {
        success: false,
        error: 'Empty file uploaded',
        originalError: 'Empty buffer'
      };
    }

    if (!pdf) {
      return {
        success: false,
        error: 'PDF parsing library not available. Please convert to TXT format.',
        originalError: 'pdf-parse library not loaded'
      };
    }

    const pdfBuffer = Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer);
    
    // Basic PDF header check
    const header = pdfBuffer.toString('ascii', 0, 4);
    if (header !== '%PDF') {
      return {
        success: false,
        error: 'Invalid PDF file format',
        originalError: 'Missing PDF header'
      };
    }

    console.log('Attempting PDF parsing...');
    
    // Try parsing with timeout
    const parsePromise = pdf(pdfBuffer);
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('PDF parsing timeout')), 30000)
    );
    
    const data = await Promise.race([parsePromise, timeoutPromise]);
    
    console.log('PDF parsing result:', {
      pages: data.numpages,
      textLength: data.text?.length || 0
    });

    if (!data.text || data.text.trim().length === 0) {
      return {
        success: false,
        error: 'PDF contains no readable text (likely image-based)',
        originalError: 'No text extracted'
      };
    }

    return {
      success: true,
      text: data.text.trim(),
      pages: data.numpages
    };

  } catch (error) {
    console.error('PDF extraction error:', error.message);
    
    let userMessage = 'PDF parsing failed';
    if (error.message.includes('timeout')) {
      userMessage = 'PDF is too complex to process';
    } else if (error.message.includes('Invalid PDF')) {
      userMessage = 'Corrupted or invalid PDF file';
    } else if (error.message.includes('encrypted')) {
      userMessage = 'PDF is password protected';
    }

    return {
      success: false,
      error: userMessage,
      originalError: error.message
    };
  }
}

module.exports = { extractTextFromPDF };