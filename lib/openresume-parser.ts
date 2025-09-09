// OpenResume-inspired CV parser (client-safe version)
import { CVData, PersonalInfo, Experience, Education } from '@/types/cv-types';

export interface ParseResult {
  success: boolean;
  data?: CVData;
  confidence: number;
  error?: string;
}

// Feature scoring system inspired by OpenResume
interface FeatureSet {
  matcher: (text: string) => boolean;
  score: number;
  description: string;
}

// Name feature sets
const nameFeatures: FeatureSet[] = [
  { matcher: (text) => /^[A-Z][a-z]+(\s+[A-Z][a-z]+)+$/.test(text.trim()), score: 5, description: 'Proper name format' },
  { matcher: (text) => /^[A-Z\s\.]+$/.test(text) && text.length > 3, score: 3, description: 'Letters, spaces, periods only' },
  { matcher: (text) => text.includes('@'), score: -4, description: 'Contains @ (email)' },
  { matcher: (text) => /\d/.test(text), score: -4, description: 'Contains numbers' },
  { matcher: (text) => text.includes(','), score: -4, description: 'Contains comma (address)' },
];

// Email feature sets
const emailFeatures: FeatureSet[] = [
  { matcher: (text) => /\S+@\S+\.\S+/.test(text), score: 10, description: 'Email format' },
  { matcher: (text) => text.includes('@'), score: 5, description: 'Contains @' },
];

// Phone feature sets
const phoneFeatures: FeatureSet[] = [
  { matcher: (text) => /\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4}/.test(text), score: 8, description: 'Phone format' },
  { matcher: (text) => /(\+\d{1,3}[\s-]?)?\d{2,3}[\s-]?\d{3}[\s-]?\d{4}/.test(text), score: 6, description: 'International phone' },
  { matcher: (text) => /^\d+$/.test(text.replace(/[\s-()]/g, '')), score: 3, description: 'Numbers only' },
];

// Job title keywords
const jobTitleKeywords = [
  'manager', 'director', 'analyst', 'engineer', 'developer', 'designer', 'consultant',
  'specialist', 'coordinator', 'assistant', 'associate', 'lead', 'senior', 'junior',
  'intern', 'supervisor', 'executive', 'officer', 'representative', 'technician'
];

// Company indicators
const companyIndicators = [
  'inc', 'llc', 'corp', 'ltd', 'company', 'corporation', 'group', 'solutions',
  'systems', 'technologies', 'services', 'consulting', 'partners'
];

// Education keywords
const educationKeywords = [
  'university', 'college', 'school', 'institute', 'academy', 'bachelor', 'master',
  'degree', 'diploma', 'certificate', 'phd', 'doctorate', 'associate'
];

function calculateFeatureScore(text: string, features: FeatureSet[]): number {
  return features.reduce((score, feature) => {
    return score + (feature.matcher(text) ? feature.score : 0);
  }, 0);
}

function extractBestMatch(lines: string[], features: FeatureSet[]): string {
  let bestScore = -Infinity;
  let bestMatch = '';
  
  for (const line of lines) {
    const score = calculateFeatureScore(line, features);
    if (score > bestScore) {
      bestScore = score;
      bestMatch = line;
    }
  }
  
  return bestMatch;
}

function extractPersonalInfo(lines: string[]): PersonalInfo {
  // Get first few lines for profile section
  const profileLines = lines.slice(0, 10);
  
  // Extract name (usually first line or highest scoring)
  const fullName = extractBestMatch(profileLines, nameFeatures);
  
  // Extract email
  const emailLine = profileLines.find(line => /@/.test(line));
  const emailMatch = emailLine?.match(/\S+@\S+\.\S+/);
  const email = emailMatch ? emailMatch[0] : '';
  
  // Extract phone
  const phoneLine = profileLines.find(line => /\d{3}/.test(line));
  const phoneMatch = phoneLine?.match(/(\+?\d{1,3}[\s-]?)?\(?\d{2,3}\)?[\s-]?\d{3}[\s-]?\d{4}/);
  const phone = phoneMatch ? phoneMatch[0] : '';
  
  // Extract job title (look for job title keywords)
  let jobTitle = '';
  for (const line of profileLines) {
    const lowerLine = line.toLowerCase();
    if (jobTitleKeywords.some(keyword => lowerLine.includes(keyword))) {
      jobTitle = line;
      break;
    }
  }
  
  // Extract location (look for city, state pattern)
  const locationMatch = profileLines.find(line => 
    /[A-Z][a-zA-Z\s]+,\s*[A-Z]{2}/.test(line) || 
    /[A-Z][a-zA-Z\s]+,\s*[A-Z][a-zA-Z\s]+/.test(line)
  );
  const location = locationMatch || '';
  
  return {
    fullName: fullName.replace(/[^\w\s\.]/g, '').trim(),
    jobTitle: jobTitle.trim(),
    email: email.trim(),
    phone: phone.trim(),
    location: location.trim()
  };
}

function extractSummary(lines: string[]): string {
  const summaryKeywords = ['summary', 'profile', 'objective', 'about', 'overview'];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();
    if (summaryKeywords.some(keyword => line.includes(keyword))) {
      // Look for content in next few lines
      const summaryLines = [];
      for (let j = i + 1; j < Math.min(i + 5, lines.length); j++) {
        const nextLine = lines[j].trim();
        if (nextLine && !isLikelySectionHeader(nextLine)) {
          summaryLines.push(nextLine);
        } else if (summaryLines.length > 0) {
          break;
        }
      }
      return summaryLines.join(' ').replace(/^[•\-\*]\s*/, '');
    }
  }
  
  return '';
}

function isLikelySectionHeader(line: string): boolean {
  const sectionKeywords = [
    'experience', 'education', 'skills', 'work', 'employment', 'projects',
    'certifications', 'achievements', 'awards', 'languages'
  ];
  
  const lowerLine = line.toLowerCase();
  return sectionKeywords.some(keyword => lowerLine.includes(keyword)) &&
         line.length < 50; // Section headers are usually short
}

function extractExperience(lines: string[]): Experience[] {
  const experiences: Experience[] = [];
  const experienceKeywords = ['experience', 'work', 'employment', 'career'];
  
  let inExperienceSection = false;
  let currentExp: Partial<Experience> | null = null;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const lowerLine = line.toLowerCase();
    
    // Check if we're entering experience section
    if (experienceKeywords.some(keyword => lowerLine.includes(keyword)) && 
        isLikelySectionHeader(line)) {
      inExperienceSection = true;
      continue;
    }
    
    // Check if we're leaving experience section
    if (inExperienceSection && isLikelySectionHeader(line) && 
        !experienceKeywords.some(keyword => lowerLine.includes(keyword))) {
      if (currentExp && currentExp.title && currentExp.company) {
        experiences.push(currentExp as Experience);
      }
      break;
    }
    
    if (!inExperienceSection) continue;
    
    // Skip empty lines and bullets
    if (!line || line.match(/^[•\-\*]\s*$/)) continue;
    
    // Check for job title (usually contains job keywords or is first non-date line)
    if (jobTitleKeywords.some(keyword => lowerLine.includes(keyword))) {
      if (currentExp && currentExp.title && currentExp.company) {
        experiences.push(currentExp as Experience);
      }
      currentExp = {
        title: line,
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        description: ''
      };
    }
    // Check for company (usually follows job title, may contain company indicators)
    else if (currentExp && currentExp.title && !currentExp.company) {
      if (!line.match(/\d{4}/) && // Not a date
          (companyIndicators.some(indicator => lowerLine.includes(indicator)) || 
           line.length < 50)) { // Company names are usually shorter
        currentExp.company = line;
      }
    }
    // Check for dates
    else if (line.match(/\d{4}/)) {
      if (currentExp) {
        const dateMatch = line.match(/(\w+\s+\d{4}|\d{4})\s*[-–—to]*\s*(\w+\s+\d{4}|\d{4}|present|current)/i);
        if (dateMatch) {
          currentExp.startDate = dateMatch[1];
          currentExp.endDate = dateMatch[2];
        }
      }
    }
    // Check for description (bullet points or paragraphs)
    else if (currentExp && currentExp.title && currentExp.company) {
      if (line.startsWith('•') || line.startsWith('-') || line.startsWith('*')) {
        const desc = line.replace(/^[•\-\*]\s*/, '');
        currentExp.description = currentExp.description ? 
          currentExp.description + '\n• ' + desc : '• ' + desc;
      } else if (line.length > 20) { // Likely a description
        currentExp.description = currentExp.description ? 
          currentExp.description + ' ' + line : line;
      }
    }
  }
  
  // Add the last experience
  if (currentExp && currentExp.title && currentExp.company) {
    experiences.push(currentExp as Experience);
  }
  
  return experiences;
}

function extractEducation(lines: string[]): Education[] {
  const education: Education[] = [];
  const educationKeywords = ['education', 'academic', 'qualifications'];
  
  let inEducationSection = false;
  let currentEdu: Partial<Education> | null = null;
  
  for (const line of lines) {
    const lowerLine = line.toLowerCase();
    
    // Check if we're entering education section
    if (educationKeywords.some(keyword => lowerLine.includes(keyword)) && 
        isLikelySectionHeader(line)) {
      inEducationSection = true;
      continue;
    }
    
    // Check if we're leaving education section
    if (inEducationSection && isLikelySectionHeader(line) && 
        !educationKeywords.some(keyword => lowerLine.includes(keyword))) {
      if (currentEdu && currentEdu.degree && currentEdu.institution) {
        education.push(currentEdu as Education);
      }
      break;
    }
    
    if (!inEducationSection) continue;
    
    // Skip empty lines and bullets
    if (!line.trim() || line.match(/^[•\-\*]\s*$/)) continue;
    
    // Check for degree
    if (educationKeywords.some(keyword => lowerLine.includes(keyword))) {
      if (currentEdu && currentEdu.degree && currentEdu.institution) {
        education.push(currentEdu as Education);
      }
      currentEdu = {
        degree: line.trim(),
        institution: '',
        location: '',
        graduationDate: ''
      };
    }
    // Check for institution
    else if (currentEdu && currentEdu.degree && !currentEdu.institution) {
      if (educationKeywords.some(keyword => lowerLine.includes(keyword))) {
        currentEdu.institution = line.trim();
      }
    }
    // Check for graduation date
    else if (line.match(/\d{4}/)) {
      if (currentEdu) {
        const yearMatch = line.match(/\d{4}/);
        if (yearMatch) {
          currentEdu.graduationDate = yearMatch[0];
        }
      }
    }
  }
  
  // Add the last education
  if (currentEdu && currentEdu.degree && currentEdu.institution) {
    education.push(currentEdu as Education);
  }
  
  return education;
}

function extractSkills(lines: string[]): string {
  const skillsKeywords = ['skills', 'competencies', 'expertise', 'technologies'];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();
    if (skillsKeywords.some(keyword => line.includes(keyword)) && 
        isLikelySectionHeader(lines[i])) {
      // Collect skills from next few lines
      const skillLines = [];
      for (let j = i + 1; j < lines.length; j++) {
        const nextLine = lines[j].trim();
        if (nextLine && !isLikelySectionHeader(nextLine)) {
          skillLines.push(nextLine.replace(/^[•\-\*]\s*/, ''));
        } else if (skillLines.length > 0) {
          break;
        }
      }
      return skillLines.join(', ');
    }
  }
  
  return '';
}

function calculateConfidence(cvData: CVData): number {
  let score = 0;
  
  // Personal info scoring
  if (cvData.personalInfo.fullName) score += 20;
  if (cvData.personalInfo.email) score += 15;
  if (cvData.personalInfo.phone) score += 10;
  if (cvData.personalInfo.jobTitle) score += 10;
  if (cvData.personalInfo.location) score += 5;
  
  // Content scoring
  if (cvData.summary) score += 15;
  if (cvData.experience.length > 0) score += 15;
  if (cvData.education.length > 0) score += 10;
  if (cvData.skills) score += 10;
  
  return Math.min(score, 100);
}

export function parseResumeText(text: string): ParseResult {
  try {
    // Split text into lines and clean
    const lines = text.split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);
    
    if (lines.length === 0) {
      return {
        success: false,
        error: 'No text content found',
        confidence: 0
      };
    }
    
    // Extract sections using OpenResume-inspired algorithm
    const personalInfo = extractPersonalInfo(lines);
    const summary = extractSummary(lines);
    const experience = extractExperience(lines);
    const education = extractEducation(lines);
    const skills = extractSkills(lines);
    
    const cvData: CVData = {
      personalInfo,
      summary,
      experience,
      education,
      skills,
      projects: []
    };
    
    const confidence = calculateConfidence(cvData);
    
    return {
      success: true,
      data: cvData,
      confidence
    };
    
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown parsing error',
      confidence: 0
    };
  }
}