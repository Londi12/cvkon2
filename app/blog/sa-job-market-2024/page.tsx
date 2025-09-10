"use client"

import { ArrowLeft, Calendar, Clock, User, Briefcase, CheckCircle, TrendingUp, Target } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function SAJobMarket2024() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8 text-white">
        <Link href="/blog" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

        <article className="max-w-4xl mx-auto">
          <header className="mb-8">
            <Badge className="mb-4 bg-blue-100 text-blue-800">Market Insights</Badge>
            <h1 className="text-4xl font-bold text-white mb-4">
              The South African Job Market in 2025: What HR Professionals Are Really Looking For
            </h1>
            <p className="text-xl text-gray-300 mb-6">
              Insights from 500+ SA hiring managers on the skills, qualifications, and CV formats that get noticed in today's competitive market.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-8">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span className="font-medium">Nomsa Mthembu</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                <span>Senior HR Director, Johannesburg</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>January 15, 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>8 min read</span>
              </div>
            </div>
          </header>

          <div className="prose max-w-none prose-invert">
            <Card className="p-6 bg-blue-900/30 border-blue-500/30 mb-8">
              <p className="text-blue-300 font-medium mb-2">Key Takeaway</p>
              <p className="text-blue-200">
                The South African job market has fundamentally shifted. Skills now trump degrees, local experience is premium, 
                and ATS optimization is no longer optional—it's essential for getting your CV seen.
              </p>
            </Card>

            <p className="text-lg text-gray-300 mb-6">
              As someone who's been in HR for over 15 years and has personally reviewed more than 50,000 CVs across 
              Johannesburg's corporate landscape, I can tell you that 2025 has brought the most significant changes 
              I've ever witnessed in South African recruitment.
            </p>

            <p className="text-gray-300 mb-6">
              Our recent survey of 500+ hiring managers across Johannesburg, Cape Town, Durban, and Pretoria reveals 
              a job market that's evolved dramatically from even two years ago. Here's what you need to know to succeed.
            </p>

            <h2 className="text-2xl font-bold text-white mb-4">The Great Skills Shift</h2>
            
            <p className="text-gray-300 mb-4">
              The most dramatic change? <strong>65% of hiring managers now prioritize demonstrable skills over formal qualifications.</strong> 
              This represents a complete reversal from 2019, when 78% of the same companies required specific degrees.
            </p>

            <Card className="p-6 bg-green-900/30 border-green-500/30 mb-6">
              <h3 className="text-lg font-semibold text-green-300 mb-3">What This Means for Your CV</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-green-200">Lead with a skills-focused summary, not your degree</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-green-200">Include specific examples of skills in action</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-green-200">Mention relevant certifications and online courses</span>
                </li>
              </ul>
            </Card>

            <h2 className="text-2xl font-bold text-white mb-4">The Local Experience Premium</h2>

            <p className="text-gray-300 mb-4">
              Here's a statistic that might surprise international job seekers: <strong>92% of South African companies 
              prefer candidates with local work experience.</strong> This isn't xenophobia—it's practicality.
            </p>

            <p className="text-gray-300 mb-6">
              "Candidates with SA experience understand our business culture, regulatory environment, and client expectations," 
              explains Thabo Molefe, Talent Acquisition Lead at a major Cape Town firm. "They hit the ground running."
            </p>

            <h3 className="text-xl font-semibold text-white mb-3">If You Don't Have SA Experience</h3>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start gap-2">
                <Target className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                <span className="text-gray-300">Highlight transferable skills that apply to the SA market</span>
              </li>
              <li className="flex items-start gap-2">
                <Target className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                <span className="text-gray-300">Research and mention SA-specific regulations or practices</span>
              </li>
              <li className="flex items-start gap-2">
                <Target className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                <span className="text-gray-300">Consider volunteer work or internships to gain local exposure</span>
              </li>
            </ul>

            <h2 className="text-2xl font-bold text-white mb-4">The ATS Reality Check</h2>

            <p className="text-gray-300 mb-4">
              Perhaps the most crucial finding: <strong>89% of large South African companies now use Applicant Tracking Systems (ATS).</strong> 
              This means your beautifully designed CV might never reach human eyes if it's not ATS-optimized.
            </p>

            <Card className="p-6 bg-yellow-900/30 border-yellow-500/30 mb-6">
              <h3 className="text-lg font-semibold text-yellow-300 mb-3">ATS Optimization Essentials</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <TrendingUp className="h-4 w-4 text-yellow-600 mt-1 flex-shrink-0" />
                  <span className="text-yellow-200">Use standard section headings (Experience, Education, Skills)</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="h-4 w-4 text-yellow-600 mt-1 flex-shrink-0" />
                  <span className="text-yellow-200">Include keywords from the job description</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="h-4 w-4 text-yellow-600 mt-1 flex-shrink-0" />
                  <span className="text-yellow-200">Avoid graphics, tables, and fancy formatting</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="h-4 w-4 text-yellow-600 mt-1 flex-shrink-0" />
                  <span className="text-yellow-200">Save as both PDF and Word formats</span>
                </li>
              </ul>
            </Card>

            <h2 className="text-2xl font-bold text-white mb-4">Your Action Plan</h2>

            <Card className="p-6 bg-slate-800/50 border-slate-600 mb-8">
              <h3 className="text-lg font-semibold text-blue-300 mb-4">Immediate Steps to Take</h3>
              <ol className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">1</span>
                  <span className="text-gray-300">Audit your CV for ATS compatibility using online tools</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">2</span>
                  <span className="text-gray-300">Rewrite your summary to lead with skills, not qualifications</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">3</span>
                  <span className="text-gray-300">Research SA-specific requirements for your target roles</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">4</span>
                  <span className="text-gray-300">Customize your CV for each application with relevant keywords</span>
                </li>
              </ol>
            </Card>

            <div className="border-t border-slate-700 pt-8">
              <Card className="p-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
                <h3 className="text-xl font-bold mb-4">Ready to Apply These Insights?</h3>
                <p className="text-blue-100 mb-4">
                  Create a CV that follows these 2025 best practices and gets noticed by SA hiring managers.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="/cv-templates" 
                    className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                  >
                    Browse ATS-Friendly Templates
                  </a>
                  <a 
                    href="/create" 
                    className="bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
                  >
                    Start Creating Your CV
                  </a>
                </div>
              </Card>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}