"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Users, FileText, Calendar, TrendingUp } from "lucide-react"

export default function AdminPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [adminPassword, setAdminPassword] = useState("")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [stats, setStats] = useState({
    totalUsers: 1247,
    totalCVs: 3891,
    todaySignups: 23,
    thisWeekCVs: 156
  })

  // Remove redirect logic for demo

  const handleAdminAuth = () => {
    if (adminPassword === "admin123") {
      setIsAuthenticated(true)
    } else {
      alert("Invalid admin password")
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  // Allow access in demo mode

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Admin Access</CardTitle>
            <CardDescription>Enter admin password to continue</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              type="password"
              placeholder="Admin password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAdminAuth()}
            />
            <Button onClick={handleAdminAuth} className="w-full">
              Access Admin Dashboard
            </Button>
            <p className="text-sm text-gray-600 text-center">
              Demo password: admin123
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Admin Dashboard
          </h1>
          <p className="text-lg text-gray-600">Monitor platform usage and user activity</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-blue-800">Total Users</CardTitle>
                <Users className="h-4 w-4 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">{stats.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-blue-700">+{stats.todaySignups} today</p>
            </CardContent>
          </Card>

          <Card className="shadow-lg bg-gradient-to-br from-emerald-50 to-emerald-100">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-emerald-800">Total CVs</CardTitle>
                <FileText className="h-4 w-4 text-emerald-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-900">{stats.totalCVs.toLocaleString()}</div>
              <p className="text-xs text-emerald-700">+{stats.thisWeekCVs} this week</p>
            </CardContent>
          </Card>

          <Card className="shadow-lg bg-gradient-to-br from-purple-50 to-purple-100">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-purple-800">New Signups</CardTitle>
                <TrendingUp className="h-4 w-4 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-900">{stats.todaySignups}</div>
              <p className="text-xs text-purple-700">Today</p>
            </CardContent>
          </Card>

          <Card className="shadow-lg bg-gradient-to-br from-amber-50 to-amber-100">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-amber-800">Weekly CVs</CardTitle>
                <Calendar className="h-4 w-4 text-amber-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-900">{stats.thisWeekCVs}</div>
              <p className="text-xs text-amber-700">This week</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Recent Users</CardTitle>
              <CardDescription>Latest user registrations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { email: "john.doe@example.com", date: "2024-01-15", cvs: 3 },
                  { email: "sarah.smith@example.com", date: "2024-01-15", cvs: 1 },
                  { email: "mike.johnson@example.com", date: "2024-01-14", cvs: 2 },
                  { email: "lisa.brown@example.com", date: "2024-01-14", cvs: 4 },
                  { email: "david.wilson@example.com", date: "2024-01-13", cvs: 1 }
                ].map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{user.email}</p>
                      <p className="text-sm text-gray-600">Joined {user.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{user.cvs} CVs</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Recent CVs</CardTitle>
              <CardDescription>Latest CV creations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Software Developer CV", user: "john.doe@example.com", date: "2024-01-15" },
                  { name: "Marketing Manager CV", user: "sarah.smith@example.com", date: "2024-01-15" },
                  { name: "Data Analyst CV", user: "mike.johnson@example.com", date: "2024-01-14" },
                  { name: "Project Manager CV", user: "lisa.brown@example.com", date: "2024-01-14" },
                  { name: "UX Designer CV", user: "david.wilson@example.com", date: "2024-01-13" }
                ].map((cv, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{cv.name}</p>
                      <p className="text-sm text-gray-600">{cv.user}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{cv.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}