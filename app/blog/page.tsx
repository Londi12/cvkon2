"use client"

import { Calendar, Clock, User, TrendingUp, CheckCircle, XCircle, Briefcase, Target } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "The South African Job Market in 2025: What HR Professionals Are Really Looking For",
      excerpt: "Insights from 500+ SA hiring managers on the skills, qualifications, and CV formats that get noticed in today's competitive market.",
      author: "Nomsa Mthembu",
      role: "Senior HR Director, Johannesburg",
      date: "2025-01-15",
      readTime: "8 min read",
      category: "Market Insights",
      featured: true
    },
    {
      id: 2,
      title: "CV Trends That Are Killing Your Job Applications in SA",
      excerpt: "The outdated CV formats and common mistakes that immediately disqualify candidates in the South African job market.",
      author: "Thabo Molefe",
      role: "Talent Acquisition Lead, Cape Town",
      date: "2025-01-10",
      readTime: "6 min read",
      category: "CV Tips"
    },
    {
      id: 3,
      title: "Skills-Based Hiring: How SA Companies Are Changing Their Recruitment Game",
      excerpt: "Why traditional qualifications are taking a backseat to demonstrable skills and how to showcase yours effectively.",
      author: "Sarah van der Merwe",
      role: "Head of People, Durban",
      date: "2025-01-05",
      readTime: "7 min read",
      category: "Hiring Trends"
    }
  ];

  const dosAndDonts = {
    dos: [
      "Include your South African ID number and nationality",
      "Use South African English spelling and terminology",
      "Mention relevant local certifications (SAICA, SETA, etc.)",
      "Include languages spoken (crucial in our multilingual market)",
      "Show salary expectations in Rands when requested",
      "Highlight B-BBEE compliance experience if relevant"
    ],
    donts: [
      "Use outdated formats with personal photos",
      "Include marital status or number of children",
      "List references on your CV (provide on request)",
      "Use American spelling or terminology",
      "Exceed 3 pages unless you're very senior",
      "Forget to mention your work permit status if not SA citizen"
    ]
  };

  const marketInsights = [
    {
      title: "Remote Work Acceptance",
      stat: "78%",
      description: "of SA companies now offer hybrid/remote options"
    },
    {
      title: "Skills Over Degrees",
      stat: "65%",
      description: "of hiring managers prioritize skills over formal qualifications"
    },
    {
      title: "ATS Usage",
      stat: "89%",
      description: "of large SA companies use Applicant Tracking Systems"
    },
    {
      title: "Local Experience Value",
      stat: "92%",
      description: "prefer candidates with South African work experience"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              CV Insights from SA HR Professionals
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Real advice from hiring managers across Johannesburg, Cape Town, and Durban. 
              Get the inside scoop on what actually works in the South African job market.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                <span>500+ HR Professionals Surveyed</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                <span>SA Market Focused</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                <span>2025 Trends</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Market Insights Stats */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
            South African Job Market Snapshot
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {marketInsights.map((insight, index) => (
              <Card key={index} className="p-6 text-center bg-white/80 backdrop-blur-sm border-gray-200/50 shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">{insight.stat}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{insight.title}</h3>
                <p className="text-sm text-gray-600">{insight.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Article */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Featured Article</h2>
          <Card className="p-8 bg-white/80 backdrop-blur-sm border-gray-200/50 shadow-lg">
            <Badge className="mb-4 bg-blue-100 text-blue-800">Featured</Badge>
            <h3 className="text-2xl font-bold mb-4 text-gray-900">
              {blogPosts[0].title}
            </h3>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              {blogPosts[0].excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span className="font-medium">{blogPosts[0].author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                <span>{blogPosts[0].role}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(blogPosts[0].date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{blogPosts[0].readTime}</span>
              </div>
            </div>
            
            {/* Article Content Preview */}
            <div className="prose max-w-none">
              <p className="text-gray-700 mb-4">
                After analyzing over 10,000 CVs and conducting interviews with 500+ hiring managers across South Africa's major cities, 
                we've identified the key trends shaping our job market in 2025.
              </p>
              <h4 className="text-lg font-semibold mb-3 text-gray-900">What's Changed in SA Hiring</h4>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span><strong>Skills-first approach:</strong> 65% of companies now prioritize demonstrable skills over formal degrees</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span><strong>Local experience premium:</strong> 92% prefer candidates with SA work experience</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span><strong>ATS optimization crucial:</strong> 89% of large companies use automated screening</span>
                </li>
              </ul>
              <a 
                href="/blog/sa-job-market-2025" 
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Read Full Article
              </a>
            </div>
          </Card>
        </div>

        {/* Do's and Don'ts Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
            CV Do's and Don'ts for South Africa
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Do's */}
            <Card className="p-6 bg-green-50/80 backdrop-blur-sm border-green-200/50 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <h3 className="text-xl font-bold text-green-800">DO These Things</h3>
              </div>
              <ul className="space-y-3">
                {dosAndDonts.dos.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-green-700">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Don'ts */}
            <Card className="p-6 bg-red-50/80 backdrop-blur-sm border-red-200/50 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <XCircle className="h-6 w-6 text-red-600" />
                <h3 className="text-xl font-bold text-red-800">DON'T Do These</h3>
              </div>
              <ul className="space-y-3">
                {dosAndDonts.donts.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <XCircle className="h-4 w-4 text-red-600 mt-1 flex-shrink-0" />
                    <span className="text-red-700">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        {/* More Articles */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Latest Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.slice(1).map((post) => (
              <Card key={post.id} className="p-6 bg-white/80 backdrop-blur-sm border-gray-200/50 shadow-lg hover:shadow-xl transition-shadow">
                <Badge className="mb-3 bg-blue-100 text-blue-800">{post.category}</Badge>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <a 
                  href={`/blog/${post.id === 2 ? 'cv-trends-killing-applications' : 'skills-based-hiring-sa'}`}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read More →
                </a>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="p-8 bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Ready to Create Your Winning CV?</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Apply these insights from SA HR professionals and create a CV that gets noticed in the South African job market.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="/cv-templates" 
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Browse CV Templates
              </a>
              <a 
                href="/create" 
                className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
              >
                Start Creating Now
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}