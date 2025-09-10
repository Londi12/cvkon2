"use client"

import { useState, useEffect } from 'react'
import { BarChart, X, AlertCircle, Check, TrendingUp } from 'lucide-react'
import type { CVData } from '@/types/cv-types'
import { FloatingButton } from '@/components/ui/floating-button'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { motion, AnimatePresence } from 'framer-motion'

interface ATSFloatingPanelProps {
  cvData: CVData
  currentSection: string
  isOpen?: boolean
  onClose?: () => void
}

export function ATSFloatingPanel({ cvData, currentSection, isOpen = false, onClose }: ATSFloatingPanelProps) {
  const [activeTab, setActiveTab] = useState('score')
  const [jobDescription, setJobDescription] = useState('')
  const [isMounted, setIsMounted] = useState(false)

  // Only render on client-side to prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Analyze CV data and calculate real scores
  const analyzeCV = () => {
    let totalScore = 0
    const issues: string[] = []
    const suggestions: string[] = []
    
    // Personal Info Analysis (25 points max)
    let personalScore = 0
    if (cvData.personalInfo.fullName?.trim()) personalScore += 8
    else issues.push('Missing full name')
    
    if (cvData.personalInfo.email?.trim()) personalScore += 6
    else issues.push('Missing email address')
    
    if (cvData.personalInfo.phone?.trim()) personalScore += 5
    else issues.push('Missing phone number')
    
    if (cvData.personalInfo.jobTitle?.trim()) personalScore += 4
    else suggestions.push('Add a professional job title')
    
    if (cvData.personalInfo.location?.trim()) personalScore += 2
    else suggestions.push('Add your location')
    
    totalScore += personalScore
    
    // Summary Analysis (20 points max)
    let summaryScore = 0
    if (cvData.summary?.trim()) {
      const wordCount = cvData.summary.trim().split(/\s+/).length
      if (wordCount >= 30) summaryScore += 20
      else if (wordCount >= 15) summaryScore += 15
      else if (wordCount >= 5) summaryScore += 10
      else suggestions.push('Expand your professional summary (aim for 30+ words)')
      
      if (wordCount < 15) suggestions.push('Add more detail to your summary')
    } else {
      issues.push('Missing professional summary')
    }
    totalScore += summaryScore
    
    // Experience Analysis (30 points max)
    let experienceScore = 0
    if (cvData.experience?.length > 0) {
      const validExperiences = cvData.experience.filter(exp => 
        exp.title?.trim() && exp.company?.trim()
      )
      
      if (validExperiences.length >= 2) experienceScore += 25
      else if (validExperiences.length === 1) experienceScore += 20
      
      // Check for dates
      const withDates = validExperiences.filter(exp => exp.startDate?.trim())
      if (withDates.length === validExperiences.length) experienceScore += 3
      else suggestions.push('Add dates to all work experiences')
      
      // Check for descriptions
      const withDescriptions = validExperiences.filter(exp => 
        exp.description?.trim() && exp.description.trim().length > 20
      )
      if (withDescriptions.length === validExperiences.length) experienceScore += 2
      else suggestions.push('Add detailed descriptions to work experiences')
      
      if (validExperiences.length === 0) issues.push('Add at least one work experience')
    } else {
      issues.push('No work experience added')
    }
    totalScore += experienceScore
    
    // Education Analysis (15 points max)
    let educationScore = 0
    if (cvData.education?.length > 0) {
      const validEducation = cvData.education.filter(edu => 
        edu.degree?.trim() && edu.institution?.trim()
      )
      
      if (validEducation.length >= 1) educationScore += 12
      
      const withDates = validEducation.filter(edu => edu.graduationDate?.trim())
      if (withDates.length === validEducation.length) educationScore += 3
      else suggestions.push('Add graduation dates to education')
      
      if (validEducation.length === 0) suggestions.push('Add your educational background')
    } else {
      suggestions.push('Consider adding your education')
    }
    totalScore += educationScore
    
    // Skills Analysis (10 points max)
  // Patch: Confirmed typeof check for cvData.skills before .trim() and .split()
    let skillsScore = 0
    if (typeof cvData.skills === "string" && cvData.skills.trim()) {
      const skillsList = cvData.skills.split(',').map(s => s.trim()).filter(s => s.length > 0)
      if (skillsList.length >= 8) skillsScore += 10
      else if (skillsList.length >= 5) skillsScore += 8
      else if (skillsList.length >= 3) skillsScore += 6
      else suggestions.push('Add more skills (aim for 5+ skills)')
      
      if (skillsList.length < 5) suggestions.push('Add more relevant skills')
    } else {
      issues.push('No skills listed')
    }
    totalScore += skillsScore
    
    return {
      totalScore: Math.min(totalScore, 100),
      personalScore,
      summaryScore,
      experienceScore,
      educationScore,
      skillsScore,
      issues,
      suggestions
    }
  }
  
  const analysis = analyzeCV()
  
  // Get current section score
  const getCurrentSectionScore = () => {
    const baseSection = currentSection.split('-')[0]
    switch (baseSection) {
      case 'personal': return (analysis.personalScore / 25) * 100
      case 'summary': return (analysis.summaryScore / 20) * 100
      case 'experience': return (analysis.experienceScore / 30) * 100
      case 'education': return (analysis.educationScore / 15) * 100
      case 'skills': return (analysis.skillsScore / 10) * 100
      default: return analysis.totalScore
    }
  }
  
  const sectionScore = Math.round(getCurrentSectionScore())
  
  // Get section-specific feedback
  const getSectionFeedback = () => {
    const baseSection = currentSection.split('-')[0]
    const feedback: string[] = []
    
    switch (baseSection) {
      case 'personal':
        if (!cvData.personalInfo.fullName?.trim()) feedback.push('Add your full name')
        if (!cvData.personalInfo.email?.trim()) feedback.push('Add your email address')
        if (!cvData.personalInfo.phone?.trim()) feedback.push('Add your phone number')
        if (!cvData.personalInfo.jobTitle?.trim()) feedback.push('Add a professional job title')
        break
      case 'summary':
        if (!cvData.summary?.trim()) feedback.push('Write a professional summary')
        else if (cvData.summary.trim().split(/\s+/).length < 30) feedback.push('Expand your summary (aim for 30+ words)')
        break
      case 'experience':
        const validExp = cvData.experience?.filter(exp => exp.title?.trim() && exp.company?.trim()) || []
        if (validExp.length === 0) feedback.push('Add at least one work experience')
        if (validExp.some(exp => !exp.startDate?.trim())) feedback.push('Add dates to all experiences')
        if (validExp.some(exp => !exp.description?.trim() || exp.description.trim().length < 20)) feedback.push('Add detailed job descriptions')
        break
      case 'education':
        const validEdu = cvData.education?.filter(edu => edu.degree?.trim() && edu.institution?.trim()) || []
        if (validEdu.length === 0) feedback.push('Add your educational background')
        if (validEdu.some(edu => !edu.graduationDate?.trim())) feedback.push('Add graduation dates')
        break
      case 'skills':
        if (typeof cvData.skills !== "string" || !cvData.skills.trim()) {
          feedback.push('Add your skills')
        } else {
          const skillCount = cvData.skills.split(',').filter((s: string) => s.trim().length > 0).length
          if (skillCount < 5) feedback.push('Add more skills (aim for 5+ skills)')
        }
        break
    }
    
    return feedback
  }
  
  const sectionFeedback = getSectionFeedback()

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-28 right-6 z-50 w-[450px] md:w-[550px] lg:w-[600px]"
          >
            <Card className="border rounded-lg shadow-xl">
              <div className="px-6 py-5 border-b flex items-center justify-between bg-gradient-to-r from-amber-50 to-white">
                <h3 className="text-lg font-semibold text-amber-700 flex items-center gap-2">
                  <BarChart className="h-5 w-5 text-amber-600" />
                  ATS Optimization
                </h3>
                <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full hover:bg-amber-100" onClick={onClose}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid grid-cols-2 p-1.5 mx-6 mt-6 mb-2 bg-amber-50/70 rounded-lg">
                  <TabsTrigger value="score" className="text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-amber-700 data-[state=active]:shadow-sm rounded-md px-4 py-2.5">CV Score</TabsTrigger>
                  <TabsTrigger value="match" className="text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-amber-700 data-[state=active]:shadow-sm rounded-md px-4 py-2.5">Job Match</TabsTrigger>
                </TabsList>

                <TabsContent value="score" className="p-6 space-y-6">
                  <div>
                    <div className="flex justify-between mb-3">
                      <span className="text-base font-semibold text-gray-800">Overall ATS Score</span>
                      <span className={`text-base font-bold px-3 py-0.5 rounded-md ${
                        analysis.totalScore >= 80 ? 'text-green-700 bg-green-50' :
                        analysis.totalScore >= 60 ? 'text-amber-700 bg-amber-50' :
                        'text-red-700 bg-red-50'
                      }`}>{analysis.totalScore}%</span>
                    </div>
                    <div className="relative h-4 w-full overflow-hidden rounded-full bg-gray-100">
                      <div
                        className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                          analysis.totalScore >= 80 ? 'bg-gradient-to-r from-green-600 to-green-500' :
                          analysis.totalScore >= 60 ? 'bg-gradient-to-r from-amber-600 to-amber-500' :
                          'bg-gradient-to-r from-red-600 to-red-500'
                        }`}
                        style={{ width: `${analysis.totalScore}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-600 mt-2 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3 text-amber-600" />
                      {analysis.totalScore >= 80 ? 'Excellent! Your CV is well-optimized for ATS' :
                       analysis.totalScore >= 60 ? 'Good score, but there\'s room for improvement' :
                       'Your CV needs significant improvements for ATS compatibility'}
                    </p>
                  </div>
                  
                  {/* Issues and Suggestions */}
                  {analysis.issues.length > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <h5 className="text-sm font-semibold text-red-800 mb-2 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        Critical Issues ({analysis.issues.length})
                      </h5>
                      <ul className="text-xs text-red-700 space-y-1">
                        {analysis.issues.map((issue, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-red-500 mr-2">•</span>
                            {issue}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {analysis.suggestions.length > 0 && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h5 className="text-sm font-semibold text-blue-800 mb-2 flex items-center">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        Suggestions ({analysis.suggestions.length})
                      </h5>
                      <ul className="text-xs text-blue-700 space-y-1">
                        {analysis.suggestions.map((suggestion, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-blue-500 mr-2">•</span>
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                                      <div className="bg-gradient-to-br from-amber-50/70 to-white p-4 rounded-lg border border-amber-100 shadow-sm">
                    <h4 className="text-sm font-semibold mb-3 flex items-center gap-1">
                      Current Section: {currentSection.split('-')[0].toUpperCase()}
                    </h4>

                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Section Score</span>
                      <span className="text-sm font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded">
                        {sectionScore}%
                      </span>
                    </div>
                    <div className="relative h-3 w-full overflow-hidden rounded-full bg-gray-100 mb-3">
                      <div
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-500 to-amber-400 transition-all duration-500"
                        style={{ width: `${sectionScore}%` }}
                      />
                    </div>

                    {sectionScore >= 80 ? (
                      <div className="text-xs bg-green-50 border border-green-200 rounded-md p-2 flex items-start gap-1.5">
                        <Check className="h-3.5 w-3.5 text-green-600 mt-0.5" />
                        <span className="text-green-700 font-medium">This section is well-optimized!</span>
                      </div>
                    ) : sectionScore >= 60 ? (
                      <div className="text-xs bg-amber-50 border border-amber-200 rounded-md p-2 flex items-start gap-1.5">
                        <AlertCircle className="h-3.5 w-3.5 text-amber-500 mt-0.5" />
                        <span className="text-amber-700 font-medium">This section is good but could be improved.</span>
                      </div>
                    ) : (
                      <div className="text-xs bg-red-50 border border-red-200 rounded-md p-2 flex items-start gap-1.5">
                        <AlertCircle className="h-3.5 w-3.5 text-red-500 mt-0.5" />
                        <span className="text-red-700 font-medium">This section needs significant improvement.</span>
                      </div>
                    )}

                    {sectionFeedback.length > 0 && (
                      <div className="mt-4">
                        <span className="text-xs text-gray-700 font-semibold block mb-2">Section-specific feedback:</span>
                        <ul className="text-xs text-gray-600 space-y-1">
                          {sectionFeedback.map((feedback, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-amber-500 mr-2">•</span>
                              {feedback}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="match" className="p-6 space-y-6">
                  <div>
                    <h4 className="text-sm font-medium mb-2 flex items-center">
                      <TrendingUp className="h-4 w-4 mr-1 text-amber-500" />
                      Match to Job Description
                    </h4>

                    <div className="mb-4">
                      <Textarea
                        placeholder="Paste job description here to see how well your CV matches..."
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        className="text-sm min-h-[120px] border-gray-200 focus:border-amber-300 focus:ring focus:ring-amber-200 focus:ring-opacity-50 rounded-md resize-none"
                      />
                      <p className="text-xs text-gray-500 mt-1 flex items-center">
                        <TrendingUp className="h-3 w-3 mr-1 text-amber-500" />
                        We'll analyze the job description to suggest matching keywords
                      </p>
                    </div>

                    {jobDescription && (
                      <div>
                        {(() => {
                          // Analyze job description match
                          const jobWords = jobDescription.toLowerCase().split(/\W+/).filter(w => w.length > 3)
                          const cvText = `${cvData.personalInfo.jobTitle} ${cvData.summary} ${cvData.experience?.map(e => `${e.title} ${e.description}`).join(' ')} ${cvData.skills}`.toLowerCase()
                          
                          const matchingKeywords = jobWords.filter(word => cvText.includes(word))
                          const missingKeywords = jobWords.filter(word => !cvText.includes(word)).slice(0, 10)
                          const matchScore = jobWords.length > 0 ? Math.round((matchingKeywords.length / jobWords.length) * 100) : 0
                          
                          return (
                            <>
                              <div className="flex justify-between mb-2">
                                <span className="text-sm font-medium text-gray-700">Job Match Score</span>
                                <span className={`text-sm font-bold px-2 py-0.5 rounded ${
                                  matchScore >= 70 ? 'bg-green-100 text-green-700' :
                                  matchScore >= 50 ? 'bg-amber-100 text-amber-700' :
                                  'bg-red-100 text-red-700'
                                }`}>
                                  {matchScore}%
                                </span>
                              </div>
                              <div className="relative h-3 w-full overflow-hidden rounded-full bg-gray-100 mb-4">
                                <div
                                  className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                                    matchScore >= 70 ? 'bg-gradient-to-r from-green-500 to-green-400' :
                                    matchScore >= 50 ? 'bg-gradient-to-r from-amber-500 to-amber-400' :
                                    'bg-gradient-to-r from-red-500 to-red-400'
                                  }`}
                                  style={{ width: `${matchScore}%` }}
                                />
                              </div>

                              <div className="space-y-3">
                                {matchingKeywords.length > 0 && (
                                  <div>
                                    <span className="text-xs font-semibold text-gray-700 block mb-2">Matching Keywords ({matchingKeywords.length})</span>
                                    <div className="flex flex-wrap gap-1.5">
                                      {matchingKeywords.slice(0, 8).map((keyword, i) => (
                                        <span key={i} className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-md border border-green-200 flex items-center">
                                          <Check className="h-3 w-3 mr-1 text-green-500" />
                                          {keyword}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {missingKeywords.length > 0 && (
                                  <div className="mt-4">
                                    <span className="text-xs font-semibold text-gray-700 block mb-2">Missing Keywords ({missingKeywords.length})</span>
                                    <div className="flex flex-wrap gap-1.5">
                                      {missingKeywords.map((keyword, i) => (
                                        <span key={i} className="text-xs bg-gray-50 text-gray-700 px-3 py-1 rounded-md border border-gray-200 flex items-center">
                                          <span className="h-2 w-2 rounded-full bg-red-500 mr-1.5"></span>
                                          {keyword}
                                        </span>
                                      ))}
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2">Consider adding these keywords to your CV if they match your experience.</p>
                                  </div>
                                )}
                              </div>
                            </>
                          )
                        })()}
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
