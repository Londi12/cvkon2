import { ArrowRight, Filter, Search } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CoverLetterPreview } from "@/components/cover-letter-preview"

export default function CoverLetterTemplatesPage() {
  // Template categories
  const categories = ["All", "Professional", "Modern", "Creative", "Simple", "Executive"]

  // Template data
  const templates = [
    {
      id: 1,
      name: "Corporate Professional",
      category: "Professional",
      template: "professional" as const,
      popular: true,
    },
    {
      id: 2,
      name: "Modern Minimalist",
      category: "Modern",
      template: "modern" as const,
      popular: false,
    },
    {
      id: 3,
      name: "Creative Design",
      category: "Creative",
      template: "creative" as const,
      popular: true,
    },
    {
      id: 4,
      name: "Simple Clean",
      category: "Simple",
      template: "simple" as const,
      popular: false,
    },
    {
      id: 5,
      name: "Executive Elite",
      category: "Executive",
      template: "executive" as const,
      popular: true,
    },
    {
      id: 6,
      name: "Technical Expert",
      category: "Professional",
      template: "technical" as const,
      popular: false,
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header component would be here */}

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-24 bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 relative overflow-hidden">
          {/* Background elements */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>
          
          <div className="container px-4 md:px-6 mx-auto relative z-10">
            <div className="flex flex-col items-center text-center space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium text-purple-200">
                <span className="mr-2">📝</span> Professional Cover Letters
              </div>
              
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                Make a Lasting
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300">
                  First Impression
                </span>
              </h1>
              
              <p className="max-w-3xl text-purple-100 text-lg md:text-xl leading-relaxed">
                Professional cover letter templates that complement your CV perfectly. Designed to help you stand out 
                to South African employers and land more interviews.
              </p>
              
              <div className="w-full max-w-lg flex items-center space-x-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <Input 
                    className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-slate-400 backdrop-blur-sm" 
                    placeholder="Search cover letter templates..." 
                    type="search" 
                  />
                </div>
                <Button variant="outline" size="lg" className="h-12 px-6 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm">
                  <Filter className="h-5 w-5 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Templates Section */}
        <section className="w-full py-20 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Choose Your Style
              </h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Each template is designed to work seamlessly with our CV templates for a cohesive application.
              </p>
            </div>
            
            <Tabs defaultValue="All" className="w-full">
              <TabsList className="flex flex-wrap justify-center mb-12 bg-slate-100">
                {categories.map((category) => (
                  <TabsTrigger key={category} value={category} className="px-6 py-3 data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>

              {categories.map((category) => (
                <TabsContent key={category} value={category} className="mt-0">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {templates
                      .filter((template) => category === "All" || template.category === category)
                      .map((template) => (
                        <Card
                          key={template.id}
                          className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white hover:scale-105"
                        >
                          <div className="relative">
                            {template.popular && (
                              <div className="absolute top-3 right-3 bg-gradient-to-r from-orange-400 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg">
                                🔥 Popular
                              </div>
                            )}
                            <div className="h-[350px] p-6 bg-gradient-to-br from-purple-50 to-pink-50">
                              <CoverLetterPreview template={template.template} className="h-full" />
                            </div>
                            
                            {/* Hover overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                              <Link href={`/create-cover-letter?template=${template.id}`}>
                                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                  Use This Template
                                  <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                              </Link>
                            </div>
                          </div>
                          
                          <CardContent className="p-6">
                            <div className="text-center">
                              <h3 className="font-bold text-lg text-slate-900 mb-2">{template.name}</h3>
                              <p className="text-sm text-slate-600 mb-4">{template.category} Style</p>
                              <Link href={`/create-cover-letter?template=${template.id}`}>
                                <Button variant="outline" size="sm" className="w-full border-purple-200 text-purple-600 hover:bg-purple-50">
                                  Preview & Use
                                </Button>
                              </Link>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Tips Section */}
        <section className="w-full py-20 bg-gradient-to-br from-slate-50 to-purple-50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Cover Letter Writing Tips
              </h2>
              <p className="text-slate-600 text-lg max-w-3xl mx-auto">
                A great cover letter complements your CV and helps you stand out. Here are expert tips to make yours 
                irresistible to South African employers.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Customize for Each Job</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Tailor your cover letter for each position by addressing specific job requirements and company values. Show you've done your research.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl">✂️</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Keep It Concise</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Limit your cover letter to one page. Be clear and direct about why you're the right candidate. Every word should add value.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl">💪</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Show Your Value</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Highlight specific achievements that demonstrate how you can contribute to the company. Use numbers and results where possible.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-20 bg-gradient-to-r from-purple-600 to-pink-600">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Ready to Write Your Winning Cover Letter?
              </h2>
              <p className="text-purple-100 text-lg max-w-3xl mx-auto">
                Pair your professional CV with a compelling cover letter. Choose from our templates and create 
                a complete application package that gets results.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <Link href="/create-cover-letter">
                  <Button size="lg" className="bg-white text-purple-600 hover:bg-purple-50 px-8 py-4 text-lg font-bold rounded-xl shadow-2xl">
                    Start Writing Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                
                <div className="flex items-center gap-2 text-purple-100">
                  <span className="text-2xl">📝</span>
                  <span>Matches your CV perfectly • Free to use</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer component would be here */}
    </div>
  )
}
