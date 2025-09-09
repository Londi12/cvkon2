// Multi-format CV parser with client-side processing
import { parseResumeText } from './openresume-parser';

// File type detection
const detectFileType = (file: File): string => {
  const ext = file.name.split('.').pop()?.toLowerCase();
  return ['docx', 'txt', 'jpg', 'jpeg', 'png'].includes(ext || '') ? ext || 'unknown' : 'unknown';
};

// DOCX extraction using Mammoth
const extractFromDOCX = async (file: File): Promise<string> => {
  const mammoth = await import('mammoth');
  if (!file || file.size === 0) {
    throw new Error('Uploaded DOCX file is empty or missing.');
  }
  let arrayBuffer;
  try {
    arrayBuffer = await file.arrayBuffer();
  } catch (e) {
    throw new Error('Failed to read DOCX file.');
  }
  try {
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value;
  } catch (err) {
    throw new Error('Could not extract text from DOCX. The file may be corrupted or not a valid DOCX.');
  }
};

// TXT extraction
const extractFromTXT = async (file: File): Promise<string> => {
  return await file.text();
};

// Image OCR extraction
const extractFromImage = async (file: File): Promise<string> => {
  const { extractTextWithOCR } = await import('./ocr-parser');
  const result = await extractTextWithOCR(file);
  if (!result.success) {
    throw new Error(result.error || 'OCR failed');
  }
  return result.text || '';
};

// Text extraction dispatcher
const extractText = async (file: File): Promise<string> => {
  const type = detectFileType(file);
  // Defensive: Never allow PDF parsing on the client, and never import server-only code
  if (type === 'pdf') {
    throw new Error('PDF files cannot be parsed in the browser for security and compatibility reasons. Please upload your PDF via the secure upload form.');
  }
  switch(type) {
    case 'docx': return await extractFromDOCX(file);
    case 'txt': return await extractFromTXT(file);
    case 'jpg':
    case 'jpeg':
    case 'png': return await extractFromImage(file);
    default: throw new Error(`Unsupported file type: ${type}. Only DOCX, TXT, and image files are supported in the browser.`);
  }
};

// Confidence scoring
const calculateConfidence = (data: any): number => {
  let score = 0;
  if (data.personalInfo?.fullName) score += 20;
  if (data.personalInfo?.email) score += 15;
  if (data.personalInfo?.phone) score += 10;
  if (data.experience?.length > 0) score += 25;
  if (data.education?.length > 0) score += 15;
  if (data.skills) score += 15;
  return Math.min(score, 100);
};

// Main parser function
export const parseDocument = async (file: File) => {
  try {
    console.log(`Parsing ${file.name} (${detectFileType(file)})`);
    
    const rawText = await extractText(file);
    
    if (!rawText || rawText.trim().length === 0) {
      return {
        success: false,
        error: 'No text content found in the file',
        confidence: 0
      };
    }
    
    const parseResult = parseResumeText(rawText);
    const confidence = calculateConfidence(parseResult.data);
    
    return {
      success: true,
      data: parseResult.data,
      rawText,
      confidence,
      fileType: detectFileType(file)
    };
    
  } catch (error) {
    console.error('Document parsing failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown parsing error',
      confidence: 0
    };
  }
};