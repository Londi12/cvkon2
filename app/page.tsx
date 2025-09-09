"use client"

import { ArrowRight, CheckCircle, Zap, Shield, FileText, Sparkles } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
        
        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 text-white">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium">
                <span className="mr-2">🇿🇦</span> 
                <span className="text-blue-200">Built for South Africa</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Land Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  Dream Job
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed max-w-2xl">
                AI-powered CV builder with smart job matching. Create professional resumes that get you hired in South Africa's competitive job market.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/templates">
                  <Button size="lg" className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-10 py-6 text-lg font-bold rounded-2xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105">
                    Start Building
                    <ArrowRight className="ml-3 h-6 w-6" />
                  </Button>
                </Link>
                <Link href="/cv-examples">
                  <Button variant="outline" size="lg" className="border-2 border-white/50 text-white hover:bg-white/20 bg-white/10 backdrop-blur-sm px-10 py-6 text-lg font-bold rounded-2xl transition-all duration-300">
                    View Examples
                  </Button>
                </Link>
              </div>
              
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-300">15+</div>
                  <div className="text-sm text-blue-200">Templates</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-300">98%</div>
                  <div className="text-sm text-blue-200">ATS Pass Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-300">24/7</div>
                  <div className="text-sm text-blue-200">AI Support</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-2xl opacity-30 animate-pulse" />
                <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-white/20 backdrop-blur-sm">
                  <div className="space-y-6">
                    {/* Header with name and title */}
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        JS
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">John Smith</h3>
                        <p className="text-sm text-slate-600">Senior Software Developer</p>
                      </div>
                    </div>
                    
                    {/* Contact info */}
                    <div className="text-xs text-slate-500 space-y-1">
                      <p>john.smith@email.com • +27 11 123 4567</p>
                      <p>Johannesburg, South Africa</p>
                    </div>
                    
                    {/* Professional Summary */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-blue-600 border-b border-blue-200 pb-1">PROFESSIONAL SUMMARY</h4>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        Experienced software developer with 5+ years building scalable web applications. 
                        Proven track record in React, Node.js, and cloud technologies.
                      </p>
                    </div>
                    
                    {/* Experience */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-blue-600 border-b border-blue-200 pb-1">EXPERIENCE</h4>
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs font-medium text-slate-900">Senior Developer • TechCorp SA</p>
                          <p className="text-xs text-slate-600">2021 - Present</p>
                          <p className="text-xs text-slate-700">Led development of customer portal serving 10k+ users...</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Skills */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-blue-600 border-b border-blue-200 pb-1">SKILLS</h4>
                      <div className="flex flex-wrap gap-1">
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">React</span>
                        <span className="px-2 py-1 bg-cyan-100 text-cyan-800 rounded text-xs font-medium">Node.js</span>
                        <span className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded text-xs font-medium">Python</span>
                        <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs font-medium">AWS</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute -top-3 -right-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    AI Optimized
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-8 -left-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 animate-bounce">
                <CheckCircle className="h-8 w-8 text-green-400" />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 animate-bounce delay-500">
                <Zap className="h-8 w-8 text-yellow-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Why Choose CVKonnekt?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Powered by AI, designed for South Africa, built for success.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100">
              <CardHeader className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl mb-4 text-slate-900">AI-Powered</CardTitle>
                <CardDescription className="text-slate-600 text-lg leading-relaxed">
                  Smart job matching, ATS optimization, and personalized recommendations powered by advanced AI.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100">
              <CardHeader className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl mb-4 text-slate-900">ATS Optimized</CardTitle>
                <CardDescription className="text-slate-600 text-lg leading-relaxed">
                  98% pass rate through Applicant Tracking Systems. Your CV will be seen by human recruiters.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100">
              <CardHeader className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl mb-4 text-slate-900">SA Templates</CardTitle>
                <CardDescription className="text-slate-600 text-lg leading-relaxed">
                  15+ professional templates designed specifically for the South African job market.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Land Your Dream Job?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join thousands of South Africans who are getting hired faster with CVKonnekt's AI-powered platform.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/signup" className="group">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-6 text-lg font-bold rounded-2xl shadow-2xl hover:shadow-white/25 transition-all duration-300 transform hover:scale-105">
                Start Free Trial
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            
            <div className="flex items-center gap-2 text-blue-100">
              <CheckCircle className="h-5 w-5" />
              <span>7-day free trial • No credit card required</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
