// Client-safe CV parser that doesn't import any server-side modules
import { CVData, PersonalInfo, Experience, Education } from '@/types/cv-types';

export interface CVParseResult {
  success: boolean;
  data?: CVData;
  rawText?: string;
  error?: string;
  confidence: number;
  ownTemplate?: boolean;
  templateType?: string;
}

// Client-side only functions that don't require PDF parsing
export function parseTextToCV(text: string, isOwnTemplate: boolean = false): CVParseResult {
  try {
    const personalInfo = extractPersonalInfo(text);
    const summary = extractSummary(text);
    const experience = extractExperience(text);
    const education = extractEducation(text);
    const skills = extractSkills(text);

    const cvData: CVData = {
      personalInfo,
      summary,
      experience,
      education,
      skills,
      projects: []
    };

    const confidence = calculateConfidence(cvData, isOwnTemplate);

    return {
      success: true,
      data: cvData,
      rawText: text,
      confidence,
      ownTemplate: isOwnTemplate
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      confidence: 0
    };
  }
}

function extractPersonalInfo(text: string): PersonalInfo {
  const lines = text.split('\n').filter(line => line.trim());
  const firstLine = lines[0] || '';

  let fullName = '';
  const nameMatch = firstLine.match(/^([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/);
  if (nameMatch) {
    fullName = nameMatch[1].trim();
  }

  const emailMatch = text.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  const email = emailMatch ? emailMatch[1].trim() : '';

  const phoneMatch = text.match(/(?:\+\d{1,3}|0)?[\s.-]?(\d{1,3})[\s.-]?(\d{3})[\s.-]?(\d{4})/);
  const phone = phoneMatch ? `${phoneMatch[1]}-${phoneMatch[2]}-${phoneMatch[3]}` : '';

  return {
    fullName,
    jobTitle: '',
    email,
    phone,
    location: ''
  };
}

function extractSummary(text: string): string {
  const summaryMatch = text.match(/(?:summary|profile|objective)[:\s]*\n+([^]*?)(?=\n\s*(?:experience|education|skills):)/i);
  return summaryMatch ? summaryMatch[1].trim() : '';
}

function extractExperience(text: string): Experience[] {
  // Basic experience extraction
  return [];
}

function extractEducation(text: string): Education[] {
  // Basic education extraction
  return [];
}

function extractSkills(text: string): string {
  const skillsMatch = text.match(/(?:skills|competencies)[:\s]*\n+([^]*?)(?=\n\s*(?:experience|education):)/i);
  return skillsMatch ? skillsMatch[1].trim() : '';
}

function calculateConfidence(cvData: CVData, isOwnTemplate: boolean): number {
  let score = 0;
  if (cvData.personalInfo.fullName) score += 20;
  if (cvData.personalInfo.email) score += 20;
  if (cvData.summary) score += 20;
  if (cvData.experience.length > 0) score += 20;
  if (cvData.skills) score += 20;
  return Math.min(score, 100);
}