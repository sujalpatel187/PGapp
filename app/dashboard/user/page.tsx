"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { createClient } from "@/lib/supabase-client"
import { LogOut } from "lucide-react"
import Image from "next/image"
import { RatingModal } from "@/components/rating-modal"

export default function UserDashboard() {
  const router = useRouter()
  const supabase = createClient()

  const [user, setUser] = useState<any>(null)
  const [menu, setMenu] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMeal, setSelectedMeal] = useState<any>(null)
  const [showRatingForm, setShowRatingForm] = useState(false)
  const [myFeedback, setMyFeedback] = useState<any[]>([])
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [userRatings, setUserRatings] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { user: authUser },
        error,
      } = await supabase.auth.getUser()

      if (error || !authUser) {
        router.push("/login?role=pg_user")
        return
      }

      // Verify user has pg_user role
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("role")
        .eq("id", authUser.id)
        .single()

      if (userError || !userData || userData.role !== "pg_user") {
        await supabase.auth.signOut()
        router.push("/login?role=pg_user")
        return
      }

      setUser(authUser)
      await loadMenu()
      setLoading(false)
    }

    checkAuth()
  }, [])

  useEffect(() => {
    if (user) {
      loadMyFeedback()
    }
  }, [user, selectedDate])

  const loadMenu = async () => {
    const today = new Date().toISOString().split("T")[0]

    const { data, error } = await supabase
      .from("daily_menu")
      .select(`
        *,
        dishes:dish_id (*)
      `)
      .eq("meal_date", today)

    if (!error && data) {
      setMenu(data)
    }

    // Load user's ratings for today to check which dishes they already rated
    if (user) {
      const { data: ratingsData } = await supabase
        .from("ratings")
        .select("dish_id")
        .eq("user_id", user.id)
        .eq("meal_date", today)

      if (ratingsData) {
        const ratings: Record<string, boolean> = {}
        ratingsData.forEach((r: any) => {
          ratings[r.dish_id] = true
        })
        setUserRatings(ratings)
      }
    }

    console.log("data : ",data);
  }

  const loadMyFeedback = async () => {
    if (!user) return

    const { data, error } = await supabase
      .from("ratings")
      .select(`
        *,
        dishes:dish_id (name, image_url)
      `)
      .eq("user_id", user.id)
      .eq("meal_date", selectedDate)
      .order("created_at", { ascending: false })

    if (!error && data) {
      setMyFeedback(data)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  if (loading) return <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-emerald-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-700 font-medium">Loading menu...</p>
    </div>
  </div>

  return (
    <main className="min-h-screen bg-gray-50 py-4 sm:py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 sm:mb-8 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Today's Menu</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-1">Discover what's cooking today and share your feedback</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="w-full sm:w-auto">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="bg-white border border-gray-200 grid grid-cols-2 sm:grid-cols-4 w-full sm:w-auto">
            <TabsTrigger value="today" className="data-[state=active]:bg-emerald-700 data-[state=active]:text-white text-xs sm:text-sm">
              📅 Today
            </TabsTrigger>
            <TabsTrigger value="breakfast" className="data-[state=active]:bg-emerald-700 data-[state=active]:text-white text-xs sm:text-sm">
              🌅 Breakfast
            </TabsTrigger>
            <TabsTrigger value="lunch" className="data-[state=active]:bg-emerald-700 data-[state=active]:text-white text-xs sm:text-sm">
              ☀️ Lunch
            </TabsTrigger>
            <TabsTrigger value="dinner" className="data-[state=active]:bg-emerald-700 data-[state=active]:text-white text-xs sm:text-sm">
              🌙 Dinner
            </TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-4">
            <Card className="border-gray-200 bg-white">
              <CardHeader className="border-b border-gray-200">
                <CardTitle className="text-xl sm:text-2xl text-gray-900">📋 My Feedback History</CardTitle>
                <CardDescription className="text-sm sm:text-base">View your past feedback on meals</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Select Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    max={new Date().toISOString().split("T")[0]}
                    className="w-full sm:w-auto border border-gray-200 rounded-lg px-4 py-2 text-sm focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700 transition-colors"
                  />
                </div>

                {myFeedback.length === 0 ? (
                  <div className="py-12 text-center">
                    <div className="text-5xl mb-4">💬</div>
                    <p className="text-gray-500 text-base sm:text-lg">No feedback for this date</p>
                    <p className="text-gray-400 text-xs sm:text-sm mt-2">Start rating meals to see your history</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {myFeedback.map((fb) => (
                      <Card key={fb.id} className="border-l-4 border-l-emerald-700 bg-gray-50">
                        <CardHeader className="pb-3">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                            <CardTitle className="text-base sm:text-lg text-gray-900 flex items-center gap-2">
                              <span className="text-xl sm:text-2xl">🍽️</span>
                              <span className="break-words">{fb.dishes?.name}</span>
                            </CardTitle>
                            <div className="flex items-center gap-2">
                              <span className="text-yellow-500 text-sm">{"⭐".repeat(fb.rating)}</span>
                              {fb.has_issue && (
                                <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full font-medium whitespace-nowrap">
                                  Has Issue
                                </span>
                              )}
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          {fb.feedback && (
                            <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                              <p className="text-xs sm:text-sm font-semibold text-blue-900 mb-1">Your Feedback</p>
                              <p className="text-xs sm:text-sm text-blue-800 break-words">{fb.feedback}</p>
                            </div>
                          )}
                          {fb.issue_description && (
                            <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                              <p className="text-xs sm:text-sm font-semibold text-red-900 mb-1">Issue Reported</p>
                              <p className="text-xs sm:text-sm text-red-700 break-words">{fb.issue_description}</p>
                            </div>
                          )}
                          <div className="text-xs text-gray-500 pt-2">
                            Submitted: {new Date(fb.created_at).toLocaleString()}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {["breakfast", "lunch", "dinner"].map((mealType) => (
            <TabsContent key={mealType} value={mealType} className="space-y-4">
              {menu.filter((m) => m.meal_type === mealType).length === 0 ? (
                <Card className="border-gray-200 bg-white">
                  <CardContent className="py-12 text-center">
                    <div className="text-4xl sm:text-5xl mb-4">
                      {mealType === 'breakfast' && '🌅'}
                      {mealType === 'lunch' && '☀️'}
                      {mealType === 'dinner' && '🌙'}
                    </div>
                    <p className="text-gray-500 text-base sm:text-lg">No dishes available for {mealType}</p>
                  </CardContent>
                </Card>
              ) : (
                menu
                  .filter((m) => m.meal_type === mealType)
                  .map((meal) => {
                    const alreadyRated = userRatings[meal.dish_id] || false
                    return (
                      <Card key={meal.id} className="border-l-4 border-l-emerald-700 bg-white hover:shadow-md transition-shadow">
                        <CardHeader className="border-b border-gray-200">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                            <div className="flex-1">
                              <CardTitle className="text-xl sm:text-2xl text-gray-900 flex items-center gap-2">
                                <span className="text-2xl sm:text-3xl">🍽️</span>
                                <span className="break-words">{meal.dishes?.name}</span>
                              </CardTitle>
                              <CardDescription className="text-sm sm:text-base text-gray-600 mt-2">
                                {meal.dishes?.description || 'Delicious dish prepared fresh today'}
                              </CardDescription>
                            </div>
                            {alreadyRated && (
                              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs sm:text-sm rounded-full font-medium whitespace-nowrap self-start">
                                ✓ Rated
                              </span>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent className="pt-6">
                          {meal.dishes?.image_url && (
                            <div className="relative mb-6 group">
                              <div className="relative w-full max-w-full sm:max-w-md h-[200px] sm:h-[300px] rounded-lg overflow-hidden cursor-pointer transition-transform duration-300 group-hover:scale-[1.02] shadow-sm border border-gray-200">
                                <Image
                                  src={
                                    meal.dishes.image_url.startsWith('http')
                                      ? meal.dishes.image_url
                                      : supabase.storage.from('dish_images').getPublicUrl(meal.dishes.image_url).data.publicUrl
                                  }
                                  alt={meal.dishes.name}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              {/* Enlarged image on hover - hidden on mobile */}
                              <div className="hidden sm:block absolute left-0 top-0 w-[500px] h-[500px] rounded-xl overflow-hidden shadow-xl z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pointer-events-none border-2 border-gray-300">
                                <Image
                                  src={
                                    meal.dishes.image_url.startsWith('http')
                                      ? meal.dishes.image_url
                                      : supabase.storage.from('dish_images').getPublicUrl(meal.dishes.image_url).data.publicUrl
                                  }
                                  alt={meal.dishes.name}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            </div>
                          )}
                          <Button
                            onClick={() => {
                              setSelectedMeal(meal)
                              setShowRatingForm(true)
                            }}
                            disabled={alreadyRated}
                            className="w-full h-12 bg-emerald-700 hover:bg-emerald-800 shadow-sm text-sm sm:text-base font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
                          >
                            {alreadyRated ? "✓ Already Rated Today" : "⭐ Rate & Give Feedback"}
                          </Button>
                        </CardContent>
                      </Card>
                    )
                  })
              )}
            </TabsContent>
          ))}
        </Tabs>

        {showRatingForm && selectedMeal && (
          <RatingModal
            meal={selectedMeal}
            user={user}
            supabase={supabase}
            onSubmit={() => {
              setShowRatingForm(false)
              setSelectedMeal(null)
              loadMenu()
              loadMyFeedback()
              alert("Rating submitted successfully!")
            }}
            onCancel={() => {
              setShowRatingForm(false)
              setSelectedMeal(null)
            }}
          />
        )}
      </div>
    </main>
  )
}
