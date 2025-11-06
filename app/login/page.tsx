"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createClient } from "@/lib/supabase-client"
import { AlertCircle } from "lucide-react"

const roleNames = {
  pg_user: "PG User",
  kitchen_staff: "Kitchen Staff",
  manager: "Manager",
}

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const role = (searchParams.get("role") || "pg_user") as keyof typeof roleNames

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [fullName, setFullName] = useState("")
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setLoading(true)

    try {
      if (isSignUp) {
        // Sign up
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              role: role,
            },
          },
        })

        if (signUpError) throw signUpError

        // Create user record in users table
        if (data.user) {
          const { error: insertError } = await supabase.from("users").insert([
            {
              id: data.user.id,
              email,
              password_hash: "managed_by_auth",
              full_name: fullName,
              role,
            },
          ])

          if (insertError) throw insertError
        }

        setSuccess("Account created! Please check your email to verify.")
        setIsSignUp(false)
        setEmail("")
        setPassword("")
        setFullName("")
      } else {
        // Sign in
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (signInError) throw signInError

        // Verify user's role matches the requested role
        if (data.user) {
          const { data: userData, error: userError } = await supabase
            .from("users")
            .select("role")
            .eq("id", data.user.id)
            .single()

          if (userError) throw userError

          // Check if user's actual role matches the login page role
          if (userData.role !== role) {
            await supabase.auth.signOut()
            throw new Error(`Access denied. This account is registered as ${roleNames[userData.role as keyof typeof roleNames]}, not ${roleNames[role]}. Please use the correct login page.`)
          }

          // Redirect based on verified role
          if (userData.role === "pg_user") {
            router.push("/dashboard/user")
          } else if (userData.role === "kitchen_staff") {
            router.push("/dashboard/kitchen")
          } else if (userData.role === "manager") {
            router.push("/dashboard/manager")
          }
        }
      }
    } catch (err: any) {
      setError(err.message || "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-md border border-gray-200">
        <CardHeader className="text-center space-y-3 pb-6">
          <div className="inline-block mx-auto px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-semibold">
            {roleNames[role]}
          </div>
          <CardTitle className="text-3xl font-bold text-gray-900">
            {isSignUp ? "Create Account" : "Welcome Back"}
          </CardTitle>
          <CardDescription className="text-base">{isSignUp ? "Join our food management community" : "Sign in to continue to your dashboard"}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Full Name</label>
                <Input
                  type="text"
                  placeholder="Your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="border-gray-300 focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Email</label>
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border-gray-300 focus:border-emerald-500 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="border-gray-300 focus:border-emerald-500 focus:ring-emerald-500"
              />
            </div>

            {error && (
              <div className="flex gap-2 p-3 bg-red-50 border border-red-300 rounded-lg text-sm text-red-700">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-lg text-sm text-emerald-700 font-medium">{success}</div>
            )}

            <Button type="submit" className="w-full h-11 bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-sm" disabled={loading}>
              {loading ? "Loading..." : isSignUp ? "Sign Up" : "Sign In"}
            </Button>

            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp)
                setError("")
                setSuccess("")
              }}
              className="w-full text-sm text-emerald-700 hover:text-emerald-800 font-medium underline"
            >
              {isSignUp ? "Already have an account? Sign in" : "Don't have an account? Sign up"}
            </button>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
