"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { createClient } from "@/lib/supabase-client"
import { LogOut, Download, Zap, Eye, X } from "lucide-react"
import Image from "next/image"

export default function ManagerDashboard() {
  const router = useRouter()
  const supabase = createClient()

  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [analytics, setAnalytics] = useState<any[]>([])
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [allFeedback, setAllFeedback] = useState<any[]>([])
  const [analyzingDish, setAnalyzingDish] = useState<string | null>(null)
  const [viewingImages, setViewingImages] = useState<{ dishImage: string | null, issueImage: string | null } | null>(null)

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { user: authUser },
        error,
      } = await supabase.auth.getUser()

      if (error || !authUser) {
        router.push("/login?role=manager")
        return
      }

      // Verify user has manager role
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("role")
        .eq("id", authUser.id)
        .single()

      if (userError || !userData || userData.role !== "manager") {
        await supabase.auth.signOut()
        router.push("/login?role=manager")
        return
      }

      setUser(authUser)
      await loadAnalytics()
      setLoading(false)
    }

    checkAuth()
  }, [selectedDate])

  const loadAnalytics = async () => {
    const { data, error } = await supabase
      .from("feedback_analytics")
      .select(`
        *,
        dishes:dish_id (name)
      `)
      .eq("meal_date", selectedDate)

    if (!error && data) {
      setAnalytics(data)
    }

    // Load all feedback for selected date
    const { data: feedbackData, error: feedbackError } = await supabase
      .from("ratings")
      .select(`
        *,
        user:user_id (full_name),
        dishes:dish_id (name)
      `)
      .eq("meal_date", selectedDate)

    if (!feedbackError && feedbackData) {
      setAllFeedback(feedbackData)
    }
  }

  const handleAnalyzeAll = async () => {
    setAnalyzingDish("all")
    try {
      // Get all unique dishes for the date
      const dishes = [...new Set(analytics.map((a) => a.dish_id))]

      for (const dishId of dishes) {
        await fetch("/api/analyze-feedback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mealDate: selectedDate,
            dishId,
          }),
        })
      }

      await loadAnalytics()
      alert("All feedback analyzed successfully!")
    } catch (error) {
      console.error("Error analyzing feedback:", error)
      alert("Error analyzing feedback")
    } finally {
      setAnalyzingDish(null)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  const downloadReport = () => {
    const csv = [
      ["Date", "Dish", "User", "Rating", "Feedback", "Has Issue", "Issue Description"],
      ...allFeedback.map((f) => [
        f.meal_date,
        f.dishes?.name || "N/A",
        f.user?.full_name || "Anonymous",
        f.rating,
        f.feedback || "",
        f.has_issue ? "Yes" : "No",
        f.issue_description || "",
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `feedback-${selectedDate}.csv`
    a.click()
  }

  if (loading) return <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-emerald-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-700 font-medium">Loading dashboard...</p>
    </div>
  </div>

  return (
    <main className="min-h-screen bg-gray-50 py-4 sm:py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 sm:mb-8 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Manager Dashboard</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-1">Monitor and analyze food quality feedback</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="w-full sm:w-auto">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-stretch sm:items-end bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Select Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              max={new Date().toISOString().split("T")[0]}
              className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700 transition-colors"
            />
          </div>
          <div className="flex items-end">
            <Button onClick={handleAnalyzeAll} disabled={analyzingDish === "all"} className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 shadow-sm text-sm sm:text-base">
              <Zap className="w-4 h-4 mr-2" />
              {analyzingDish === "all" ? "Analyzing..." : "Analyze All"}
            </Button>
          </div>
        </div>

        <Tabs defaultValue="summary" className="space-y-6">
          <TabsList className="bg-white border border-gray-200 grid grid-cols-2 w-full sm:w-auto">
            <TabsTrigger value="summary" className="data-[state=active]:bg-emerald-700 data-[state=active]:text-white text-xs sm:text-sm">Summary</TabsTrigger>
            <TabsTrigger value="feedback" className="data-[state=active]:bg-emerald-700 data-[state=active]:text-white text-xs sm:text-sm">Detailed Feedback</TabsTrigger>
          </TabsList>

          <TabsContent value="summary" className="space-y-4">
            {analytics.length === 0 ? (
              <Card className="border-gray-200 bg-white">
                <CardContent className="py-12 text-center">
                  <div className="text-4xl sm:text-5xl mb-4">📊</div>
                  <p className="text-gray-500 text-base sm:text-lg">No analytics data for this date</p>
                </CardContent>
              </Card>
            ) : (
              analytics.map((item) => (
                <Card key={item.id} className="border-gray-200 bg-white hover:shadow-md transition-shadow">
                  <CardHeader className="border-b border-gray-200">
                    <CardTitle className="text-xl sm:text-2xl text-gray-900 break-words">{item.dishes?.name || "N/A"}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                      <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200">
                        <p className="text-xs sm:text-sm text-blue-700 font-medium mb-1">Total Ratings</p>
                        <p className="text-2xl sm:text-3xl font-bold text-blue-800">{item.total_ratings}</p>
                      </div>
                      <div className="bg-purple-50 p-3 sm:p-4 rounded-lg border border-purple-200">
                        <p className="text-xs sm:text-sm text-purple-700 font-medium mb-1">Average Rating</p>
                        <p className="text-2xl sm:text-3xl font-bold text-purple-800">{item.average_rating?.toFixed(1)} ⭐</p>
                      </div>
                      <div className="bg-emerald-50 p-3 sm:p-4 rounded-lg border border-emerald-200">
                        <p className="text-xs sm:text-sm text-emerald-700 font-medium mb-1">Positive</p>
                        <p className="text-2xl sm:text-3xl font-bold text-emerald-800">{item.positive_count}</p>
                      </div>
                      <div className="bg-red-50 p-3 sm:p-4 rounded-lg border border-red-200">
                        <p className="text-xs sm:text-sm text-red-700 font-medium mb-1">Issues</p>
                        <p className="text-2xl sm:text-3xl font-bold text-red-800">{item.negative_count}</p>
                      </div>
                    </div>

                    {item.common_issues && (
                      <div className="p-3 sm:p-4 bg-orange-50 rounded-lg border border-orange-200 shadow-sm">
                        <p className="text-xs sm:text-sm font-bold text-orange-900 mb-2 flex items-center gap-2">
                          <span className="text-base sm:text-lg">⚠️</span> Common Issues
                        </p>
                        <p className="text-xs sm:text-sm text-orange-800 leading-relaxed break-words">{item.common_issues}</p>
                      </div>
                    )}

                    {item.ai_summary && (
                      <div className="p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200 shadow-sm">
                        <p className="text-xs sm:text-sm font-bold text-blue-900 mb-2 flex items-center gap-2">
                          <span className="text-base sm:text-lg">🤖</span> AI Summary
                        </p>
                        <p className="text-xs sm:text-sm text-blue-800 leading-relaxed break-words">{item.ai_summary}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="feedback" className="space-y-4">
            <div className="mb-4">
              <Button onClick={downloadReport} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 shadow-sm text-sm sm:text-base">
                <Download className="w-4 h-4" />
                Download as CSV
              </Button>
            </div>

            {allFeedback.length === 0 ? (
              <Card className="border-gray-200 bg-white">
                <CardContent className="py-12 text-center">
                  <div className="text-4xl sm:text-5xl mb-4">💬</div>
                  <p className="text-gray-500 text-base sm:text-lg">No feedback for this date</p>
                </CardContent>
              </Card>
            ) : (
              allFeedback.map((feedback) => (
                <Card key={feedback.id} className="border-l-4 border-l-emerald-700 bg-white hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="flex-1">
                        <CardTitle className="text-base sm:text-lg text-gray-900 flex items-center gap-2">
                          <span className="text-xl sm:text-2xl">🍽️</span>
                          <span className="break-words">{feedback.dishes?.name} - {feedback.user?.full_name}</span>
                        </CardTitle>
                        <CardDescription className="flex flex-wrap items-center gap-2 text-sm sm:text-base mt-2">
                          <span className="font-medium">Rating:</span>
                          <span className="text-yellow-500 text-sm">{"⭐".repeat(feedback.rating)}</span>
                          {feedback.has_issue && <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full font-medium whitespace-nowrap">Has Issue</span>}
                        </CardDescription>
                      </div>
                      {(feedback.dishes?.image_url || feedback.issue_image_url) && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setViewingImages({
                            dishImage: feedback.dishes?.image_url || null,
                            issueImage: feedback.issue_image_url || null
                          })}
                          className="flex items-center gap-2 text-xs sm:text-sm w-full sm:w-auto"
                        >
                          <Eye className="w-4 h-4" />
                          View Images
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {feedback.feedback && (
                      <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                        <p className="text-xs sm:text-sm font-semibold text-blue-900 mb-1">Feedback</p>
                        <p className="text-xs sm:text-sm text-blue-800 break-words">{feedback.feedback}</p>
                      </div>
                    )}
                    {feedback.issue_description && (
                      <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                        <p className="text-xs sm:text-sm font-semibold text-red-900 mb-1">Issue Description</p>
                        <p className="text-xs sm:text-sm text-red-700 break-words">{feedback.issue_description}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Image Viewing Modal */}
      {viewingImages && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={() => setViewingImages(null)}>
          <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between rounded-t-xl">
              <h3 className="text-2xl font-bold text-gray-900">Image Gallery</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setViewingImages(null)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="p-6 space-y-8">
              {viewingImages.dishImage && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🍽️</span>
                    <h4 className="text-xl font-bold text-emerald-700">Dish Image</h4>
                  </div>
                  <div className="relative w-full h-[400px] rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                    <Image
                      src={
                        viewingImages.dishImage.startsWith('http')
                          ? viewingImages.dishImage
                          : supabase.storage.from('dish_images').getPublicUrl(viewingImages.dishImage).data.publicUrl
                      }
                      alt="Dish"
                      fill
                      className="object-contain bg-gray-50"
                    />
                  </div>
                </div>
              )}

              {viewingImages.issueImage && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">⚠️</span>
                    <h4 className="text-xl font-bold text-red-700">Issue Image</h4>
                  </div>
                  <div className="relative w-full h-[400px] rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                    <Image
                      src={
                        viewingImages.issueImage.startsWith('http')
                          ? viewingImages.issueImage
                          : supabase.storage.from('issue_images').getPublicUrl(viewingImages.issueImage).data.publicUrl
                      }
                      alt="Issue"
                      fill
                      className="object-contain bg-gray-50"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
