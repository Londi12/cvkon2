"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, X } from "lucide-react"

export default function PricingPage() {
  const { user, hasActiveSubscription } = useAuth()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState("")

  const currentPlan = user?.user_metadata?.subscription || "free"

  const handleSubscribe = async (plan: string) => {
    if (!user) {
      router.push("/login?redirect=pricing")
      return
    }

    setIsLoading(plan)
    
    // Simulate payment processing
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('cvko_subscription', plan)
        window.location.reload()
      }
      setIsLoading("")
    }, 1500)
  }

  const plans = [
    {
      name: "Free",
      price: "R0",
      period: "forever",
      description: "Perfect for getting started",
      features: [
        "Create unlimited CVs",
        "Basic templates",
        "Online editing",
        "Profile storage"
      ],
      limitations: [
        "No PDF downloads",
        "No premium templates",
        "No cover letters"
      ],
      buttonText: "Current Plan",
      disabled: true,
      current: currentPlan === "free"
    },
    {
      name: "Base",
      price: "R99",
      period: "per month",
      description: "Essential features for job seekers",
      features: [
        "Everything in Free",
        "PDF downloads",
        "Premium templates",
        "Cover letter builder",
        "ATS optimization"
      ],
      limitations: [
        "No priority support",
        "No advanced analytics"
      ],
      buttonText: currentPlan === "base" ? "Current Plan" : "Upgrade to Base",
      disabled: currentPlan === "base",
      current: currentPlan === "base",
      popular: true
    },
    {
      name: "Premium",
      price: "R149",
      period: "per month",
      description: "Complete professional package",
      features: [
        "Everything in Base",
        "Priority support",
        "Advanced CV analytics",
        "Multiple CV versions",
        "LinkedIn optimization",
        "Interview preparation guide"
      ],
      limitations: [],
      buttonText: currentPlan === "premium" ? "Current Plan" : "Upgrade to Premium",
      disabled: currentPlan === "premium",
      current: currentPlan === "premium"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Unlock your career potential with our professional CV builder
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card 
              key={plan.name} 
              className={`relative shadow-lg hover:shadow-xl transition-all duration-300 ${
                plan.popular ? 'border-2 border-emerald-500 scale-105' : ''
              } ${plan.current ? 'bg-gradient-to-br from-emerald-50 to-emerald-100' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-600 ml-2">/{plan.period}</span>
                </div>
                <CardDescription className="mt-2">{plan.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold text-green-700 mb-3">Included:</h4>
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.limitations.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-500 mb-3">Not included:</h4>
                    <ul className="space-y-2">
                      {plan.limitations.map((limitation, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-500">
                          <X className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0" />
                          {limitation}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Button
                  className={`w-full ${
                    plan.current 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : plan.popular 
                        ? 'bg-emerald-600 hover:bg-emerald-700' 
                        : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                  disabled={plan.disabled || isLoading === plan.name.toLowerCase()}
                  onClick={() => handleSubscribe(plan.name.toLowerCase())}
                >
                  {isLoading === plan.name.toLowerCase() ? 'Processing...' : plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            All plans include a 7-day free trial. Cancel anytime.
          </p>
          <p className="text-sm text-gray-500">
            Prices are in South African Rand (ZAR). No setup fees or hidden charges.
          </p>
        </div>
      </div>
    </div>
  )
}