"use client"

import { Calendar, Clock, User, XCircle, AlertTriangle, CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function CVTrendsArticle() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8 text-white">
        <Link href="/blog" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Badge className="mb-4 bg-red-100 text-red-800">CV Tips</Badge>
            <h1 className="text-4xl font-bold mb-4 text-white">
              CV Trends That Are Killing Your Job Applications in SA
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-6">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>Thabo Molefe</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>January 10, 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>6 min read</span>
              </div>
            </div>
          </div>

          <div className="prose max-w-none prose-invert">
            <Card className="p-6 bg-red-900/30 border-red-500/30 mb-8">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-6 w-6 text-red-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-red-300 mb-2">Reality Check</h3>
                  <p className="text-red-200">
                    After reviewing 5,000+ CVs that were immediately rejected by SA companies, 
                    these outdated trends are the #1 reason qualified candidates never get interviews.
                  </p>
                </div>
              </div>
            </Card>

            <h2 className="text-2xl font-bold mb-4 text-white">The CV Killers</h2>
            
            <div className="space-y-6 mb-8">
              <Card className="p-6 bg-slate-800/50 border-red-500/30">
                <div className="flex items-start gap-3 mb-3">
                  <XCircle className="h-5 w-5 text-red-400 mt-1 flex-shrink-0" />
                  <h3 className="font-bold text-red-300">Personal Photos on CVs</h3>
                </div>
                <p className="text-gray-300 mb-3">
                  <strong>Why it kills your application:</strong> 87% of SA HR managers say photos create unconscious bias and legal concerns.
                </p>
                <p className="text-gray-400">
                  <strong>What to do instead:</strong> Remove all photos. Let your skills and experience speak for themselves.
                </p>
              </Card>

              <Card className="p-6 bg-slate-800/50 border-red-500/30">
                <div className="flex items-start gap-3 mb-3">
                  <XCircle className="h-5 w-5 text-red-400 mt-1 flex-shrink-0" />
                  <h3 className="font-bold text-red-300">Outdated Email Addresses</h3>
                </div>
                <p className="text-gray-300 mb-3">
                  <strong>Why it kills your application:</strong> Emails like "hotbabe2000@yahoo.com" immediately signal unprofessionalism.
                </p>
                <p className="text-gray-400">
                  <strong>What to do instead:</strong> Use firstname.lastname@gmail.com or similar professional format.
                </p>
              </Card>

              <Card className="p-6 bg-slate-800/50 border-red-500/30">
                <div className="flex items-start gap-3 mb-3">
                  <XCircle className="h-5 w-5 text-red-400 mt-1 flex-shrink-0" />
                  <h3 className="font-bold text-red-300">Generic Objective Statements</h3>
                </div>
                <p className="text-gray-300 mb-3">
                  <strong>Why it kills your application:</strong> "Seeking a challenging position to utilize my skills" tells employers nothing about your value.
                </p>
                <p className="text-gray-400">
                  <strong>What to do instead:</strong> Write a specific professional summary highlighting your key achievements and target role.
                </p>
              </Card>
            </div>

            <h2 className="text-2xl font-bold mb-4 text-white">What Actually Works in 2025</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <strong>ATS-Optimized Keywords:</strong> Use exact job posting language in your CV
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <strong>Quantified Achievements:</strong> "Increased sales by 35%" not "Responsible for sales"
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <strong>Skills-First Layout:</strong> Lead with relevant skills, not chronological history
                </div>
              </div>
            </div>

            <Card className="p-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
              <h3 className="font-bold text-white mb-4">Ready to Fix Your CV?</h3>
              <p className="text-blue-100 mb-4">
                Don't let outdated trends kill your job prospects. Create a modern, ATS-optimized CV that gets results.
              </p>
              <div className="flex gap-4">
                <a href="/cv-templates" className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors font-semibold">
                  Browse Modern Templates
                </a>
                <a href="/create" className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors font-semibold">
                  Start Creating
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}