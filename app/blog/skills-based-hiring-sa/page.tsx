"use client"

import { Calendar, Clock, User, TrendingUp, CheckCircle, Target, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function SkillsBasedHiringArticle() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8 text-white">
        <Link href="/blog" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Badge className="mb-4 bg-purple-100 text-purple-800">Hiring Trends</Badge>
            <h1 className="text-4xl font-bold mb-4 text-white">
              Skills-Based Hiring: How SA Companies Are Changing Their Recruitment Game
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-6">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>Sarah van der Merwe</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>January 5, 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>7 min read</span>
              </div>
            </div>
          </div>

          <div className="prose max-w-none prose-invert">
            <Card className="p-6 bg-purple-900/30 border-purple-500/30 mb-8">
              <div className="flex items-start gap-3">
                <TrendingUp className="h-6 w-6 text-purple-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-purple-300 mb-2">The Shift is Real</h3>
                  <p className="text-purple-200">
                    65% of South African companies now prioritize demonstrable skills over formal degrees. 
                    Here's how to position yourself for this new reality.
                  </p>
                </div>
              </div>
            </Card>

            <h2 className="text-2xl font-bold mb-4 text-white">Why Skills Matter More Than Ever</h2>
            
            <p className="text-gray-300 mb-6">
              The traditional "degree required" approach is rapidly disappearing from SA job postings. 
              Companies like Shoprite, Discovery, and Standard Bank are leading the charge in skills-first hiring.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Card className="p-6 bg-slate-800/50 border-slate-600">
                <h3 className="font-bold text-white mb-3">What Companies Want</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">Proven ability to deliver results</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">Portfolio of actual work</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">Problem-solving examples</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">Continuous learning mindset</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-slate-800/50 border-slate-600">
                <h3 className="font-bold text-white mb-3">What's Less Important</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>• Perfect academic grades</li>
                  <li>• Prestigious university names</li>
                  <li>• Years of experience alone</li>
                  <li>• Traditional career progression</li>
                </ul>
              </Card>
            </div>

            <h2 className="text-2xl font-bold mb-4 text-white">How to Showcase Your Skills</h2>
            
            <div className="space-y-6 mb-8">
              <Card className="p-6 bg-slate-800/50 border-blue-500/30">
                <div className="flex items-start gap-3 mb-3">
                  <Target className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                  <h3 className="font-bold text-blue-300">Use the STAR Method</h3>
                </div>
                <p className="text-gray-300 mb-3">
                  <strong>Situation, Task, Action, Result</strong> - Structure your achievements this way:
                </p>
                <p className="text-gray-400 italic">
                  "Faced declining customer satisfaction (S), tasked with improving service (T), 
                  implemented new feedback system (A), increased satisfaction by 40% (R)"
                </p>
              </Card>

              <Card className="p-6 bg-slate-800/50 border-green-500/30">
                <h3 className="font-bold text-green-300 mb-3">Create a Skills Portfolio</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">Screenshots of dashboards you've built</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">Before/after examples of improvements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">Testimonials from colleagues or clients</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">Certificates from online courses</span>
                  </li>
                </ul>
              </Card>
            </div>

            <h2 className="text-2xl font-bold mb-4 text-white">Top In-Demand Skills in SA</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card className="p-4 text-center bg-slate-800/50 border-slate-600">
                <h4 className="font-bold text-white mb-2">Digital Skills</h4>
                <p className="text-sm text-gray-400">Data analysis, digital marketing, automation</p>
              </Card>
              <Card className="p-4 text-center bg-slate-800/50 border-slate-600">
                <h4 className="font-bold text-white mb-2">Soft Skills</h4>
                <p className="text-sm text-gray-400">Communication, leadership, adaptability</p>
              </Card>
              <Card className="p-4 text-center bg-slate-800/50 border-slate-600">
                <h4 className="font-bold text-white mb-2">Technical Skills</h4>
                <p className="text-sm text-gray-400">Cloud computing, cybersecurity, AI/ML</p>
              </Card>
            </div>

            <Card className="p-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
              <h3 className="font-bold text-white mb-4">Ready to Highlight Your Skills?</h3>
              <p className="text-blue-100 mb-4">
                Create a skills-focused CV that showcases your abilities and gets you noticed by modern SA employers.
              </p>
              <div className="flex gap-4">
                <a href="/cv-templates" className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors font-semibold">
                  Skills-Based Templates
                </a>
                <a href="/create" className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors font-semibold">
                  Start Building
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}