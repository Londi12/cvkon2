"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

import type { User } from "@supabase/supabase-js"
import { supabase, hasValidCredentials } from "@/lib/supabase"

const DEMO_USER: User = {
  id: "demo-user-id",
  aud: "authenticated",
  email: "demo@cvkonnekt.com",
  phone: undefined,
  app_metadata: { provider: "demo" },
  user_metadata: { name: "Demo User", subscription: "free" },
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  confirmed_at: new Date().toISOString(),
  email_confirmed_at: new Date().toISOString(),
  last_sign_in_at: new Date().toISOString(),
  role: "authenticated",
  identities: [],
};

interface AuthContextType {
  user: User | null
  loading: boolean
  signUp: (email: string, password: string) => Promise<{ error: any }>
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signOut: () => Promise<void>
  demoLogin: () => void
  isConfigured: boolean
  hasActiveSubscription: boolean
  subscriptionTier: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Allow demo login to set a demo user
  useEffect(() => {
    if (typeof window !== "undefined") {
      const demo = window.localStorage.getItem("cvko_demo_login")
      if (demo === "true") {
        const subscription = window.localStorage.getItem("cvko_subscription") || "free"
        const updatedUser = {
          ...DEMO_USER,
          user_metadata: { ...DEMO_USER.user_metadata, subscription }
        }
        setUser(updatedUser)
        setLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    if (!hasValidCredentials) {
      setLoading(false)
      return
    }

    // Get initial session
    const getInitialSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()
      setUser(session?.user ?? null)
      setLoading(false)
    }

    getInitialSession()

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signUp = async (email: string, password: string) => {
    if (!hasValidCredentials) {
      return { error: { message: "Authentication is not configured. Please set up Supabase credentials." } }
    }
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || window.location.origin}/auth/callback`,
      },
    })
    return { error }
  }

  // For demo login: set demo user and flag
  const demoLogin = () => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("cvko_demo_login", "true")
      setUser(DEMO_USER)
    }
  }

  const signIn = async (email: string, password: string) => {
    if (!hasValidCredentials) {
      return { error: { message: "Authentication is not configured. Please set up Supabase credentials." } }
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { error }
  }

  const signOut = async () => {
    if (hasValidCredentials) {
      await supabase.auth.signOut()
    }
    // Clear demo login
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("cvko_demo_login")
      setUser(null)
    }
  }

  const hasActiveSubscription = user?.user_metadata?.subscription === 'base' || user?.user_metadata?.subscription === 'premium'

  const subscriptionTier = user?.user_metadata?.subscription || 'free'

  const value: AuthContextType = {
    user,
    loading,
    signUp,
    signIn,
    signOut,
    demoLogin,
    isConfigured: Boolean(hasValidCredentials),
    hasActiveSubscription,
    subscriptionTier,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
