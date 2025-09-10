"use client"

import { ArrowRight, Filter, Search, Crown, Star } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CVPreview } from "@/components/cv-preview"

export default function CVTemplatesPage() {
  const { subscriptionTier } = useAuth()
  
  const canAccessTemplate = (templateTier: string) => {
    if (templateTier === 'base') return subscriptionTier === 'base' || subscriptionTier === 'premium'
    if (templateTier === 'premium') return subscriptionTier === 'premium'
    return true
  }
  // Template categories
  const categories = ["All", "Professional", "Modern", "Creative", "Simple", "Executive"]

  // Template data with subscription tiers
  const templates = [
    {
      id: 1,
      name: "Corporate Professional",
      category: "Professional",
      template: "professional" as const,
      popular: true,
      tier: "base" as const,
    },
    {
      id: 2,
      name: "Modern Minimalist",
      category: "Modern",
      template: "modern" as const,
      popular: false,
      tier: "premium" as const,
    },
    {
      id: 3,
      name: "Creative Design",
      category: "Creative",
      template: "creative" as const,
      popular: true,
      tier: "premium" as const,
    },
    {
      id: 4,
      name: "Simple Clean",
      category: "Simple",
      template: "simple" as const,
      popular: false,
      tier: "base" as const,
    },
    {
      id: 5,
      name: "Executive Elite",
      category: "Executive",
      template: "executive" as const,
      popular: true,
      tier: "premium" as const,
    },
    {
      id: 6,
      name: "Technical Expert",
      category: "Professional",
      template: "technical" as const,
      popular: false,
      tier: "premium" as const,
    },
    {
      id: 7,
      name: "Graduate Entry",
      category: "Simple",
      template: "graduate" as const,
      popular: false,
      tier: "base" as const,
    },
    {
      id: 8,
      name: "Digital Portfolio",
      category: "Creative",
      template: "digital" as const,
      popular: true,
      tier: "premium" as const,
    },
    {
      id: 9,
      name: "Modern Executive",
      category: "Executive",
      template: "modern-executive" as const,
      popular: false,
      tier: "base" as const,
    },
    {
      id: 10,
      name: "Creative Portfolio",
      category: "Creative",
      template: "creative-portfolio" as const,
      popular: false,
      tier: "base" as const,
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
          {/* Background elements */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>
          
          <div className="container px-4 md:px-6 mx-auto relative z-10">
            <div className="flex flex-col items-center text-center space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium text-blue-200">
                <span className="mr-2">✨</span> 15+ Professional Templates
              </div>
              
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                Choose Your Perfect
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  CV Template
                </span>
              </h1>
              
              <p className="max-w-3xl text-blue-100 text-lg md:text-xl leading-relaxed">
                Professional, ATS-optimized CV templates designed specifically for the South African job market. 
                Stand out from the crowd with our modern designs.
              </p>
              
              <div className="w-full max-w-lg flex items-center space-x-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <Input 
                    className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-slate-400 backdrop-blur-sm" 
                    placeholder="Search templates..." 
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
                Browse by Category
              </h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Each template is carefully crafted to help you land your dream job in South Africa.
              </p>
            </div>
            
            <Tabs defaultValue="All" className="w-full">
              <TabsList className="flex flex-wrap justify-center mb-12 bg-slate-100">
                {categories.map((category) => (
                  <TabsTrigger key={category} value={category} className="px-6 py-3 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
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
                            <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
                              {template.popular && (
                                <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                                  🔥 Popular
                                </div>
                              )}
                              {template.tier === 'base' && (
                                <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                                  <Star className="h-3 w-3" />
                                  Base
                                </div>
                              )}
                              {template.tier === 'premium' && (
                                <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                                  <Crown className="h-3 w-3" />
                                  Premium
                                </div>
                              )}
                            </div>
                            <div className="h-[350px] p-6 bg-gradient-to-br from-slate-50 to-blue-50">
                              <CVPreview template={template.template} className="h-full" />
                            </div>
                            
                            {/* Hover overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                              {canAccessTemplate(template.tier) ? (
                                <Link href={`/create?template=${template.id}`}>
                                  <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    Use This Template
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                  </Button>
                                </Link>
                              ) : (
                                <Link href="/pricing">
                                  <Button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {template.tier === 'base' ? 'Upgrade to Base' : 'Upgrade to Premium'}
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                  </Button>
                                </Link>
                              )}
                            </div>
                          </div>
                          
                          <CardContent className="p-6">
                            <div className="text-center">
                              <h3 className="font-bold text-lg text-slate-900 mb-2">{template.name}</h3>
                              <p className="text-sm text-slate-600 mb-4">{template.category} Style</p>
                              {canAccessTemplate(template.tier) ? (
                                <Link href={`/create?template=${template.id}`}>
                                  <Button variant="outline" size="sm" className="w-full border-blue-200 text-blue-600 hover:bg-blue-50">
                                    Preview & Use
                                  </Button>
                                </Link>
                              ) : (
                                <Link href="/pricing">
                                  <Button variant="outline" size="sm" className="w-full border-purple-200 text-purple-600 hover:bg-purple-50">
                                    {template.tier === 'base' ? 'Upgrade to Base' : 'Upgrade to Premium'}
                                  </Button>
                                </Link>
                              )}
                              {!canAccessTemplate(template.tier) && (
                                <p className="text-xs text-gray-500 mt-2">
                                  Requires {template.tier === 'base' ? 'Base (R99/month)' : 'Premium (R149/month)'}
                                </p>
                              )}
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

        {/* CTA Section */}
        <section className="w-full py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Ready to Build Your Professional CV?
              </h2>
              <p className="text-blue-100 text-lg max-w-3xl mx-auto">
                Join thousands of South Africans who have successfully landed their dream jobs using our templates. 
                Start building your CV today - it's completely free!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <Link href="/create">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-bold rounded-xl shadow-2xl">
                    Start Building Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                
                <div className="flex items-center gap-2 text-blue-100">
                  <span className="text-2xl">✨</span>
                  <span>Free forever • No credit card required</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
