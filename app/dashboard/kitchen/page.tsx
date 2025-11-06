"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { createClient } from "@/lib/supabase-client"
import { LogOut } from "lucide-react"

export default function KitchenDashboard() {
  const router = useRouter()
  const supabase = createClient()

  const [user, setUser] = useState<any>(null)
  const [menu, setMenu] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [newDishName, setNewDishName] = useState("")
  const [newDishDescription, setNewDishDescription] = useState("")
  const [mealType, setMealType] = useState("breakfast")
  const [dishImage, setDishImage] = useState<File | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { user: authUser },
        error,
      } = await supabase.auth.getUser()

      if (error || !authUser) {
        router.push("/login?role=kitchen_staff")
        return
      }

      // Verify user has kitchen_staff role
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("role")
        .eq("id", authUser.id)
        .single()

      if (userError || !userData || userData.role !== "kitchen_staff") {
        await supabase.auth.signOut()
        router.push("/login?role=kitchen_staff")
        return
      }

      setUser(authUser)
      await loadMenu()
      setLoading(false)
    }

    checkAuth()
  }, [])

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
  }

  const handleAddDish = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !newDishName) return

    setSubmitting(true)
    try {
      let imageUrl = null

      // Upload image if provided
      if (dishImage) {
        const { data, error } = await supabase.storage
          .from("dish_images")
          .upload(`${Date.now()}-${dishImage.name}`, dishImage)

        if (error) throw error

        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
        imageUrl = `${supabaseUrl}/storage/v1/object/public/dish_images/${data.path}`
      }

      // Create dish
      const { data: dishData, error: dishError } = await supabase
        .from("dishes")
        .insert([
          {
            name: newDishName,
            description: newDishDescription,
            meal_type: mealType,
            image_url: imageUrl,
            created_by: user.id,
          },
        ])
        .select()

      if (dishError) throw dishError

      // Add to today's menu
      const today = new Date().toISOString().split("T")[0]

      const { error: menuError } = await supabase.from("daily_menu").insert([
        {
          dish_id: dishData[0].id,
          meal_date: today,
          meal_type: mealType,
          created_by: user.id,
        },
      ])

      if (menuError) throw menuError

      // Log the prep
      const { error: logError } = await supabase.from("dish_prep_logs").insert([
        {
          dish_id: dishData[0].id,
          prepared_by: user.id,
          meal_date: today,
          meal_type: mealType,
          status: "completed",
        },
      ])

      if (logError) throw logError

      setNewDishName("")
      setNewDishDescription("")
      setDishImage(null)
      await loadMenu()

      alert("Dish added successfully!")
    } catch (err) {
      console.error("Error adding dish:", err)
      alert("Error adding dish")
    } finally {
      setSubmitting(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  if (loading) return <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-emerald-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-700 font-medium">Loading kitchen...</p>
    </div>
  </div>

  return (
    <main className="min-h-screen bg-gray-50 py-4 sm:py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 sm:mb-8 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Kitchen Dashboard</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-1">Prepare and manage today's delicious meals</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="w-full sm:w-auto">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Add New Dish Form */}
          <Card className="lg:col-span-1 border-gray-200 bg-white shadow-sm">
            <CardHeader className="border-b border-gray-200">
              <CardTitle className="text-xl sm:text-2xl text-gray-900 flex items-center gap-2">
                <span className="text-2xl sm:text-3xl">👨‍🍳</span>
                Add New Dish
              </CardTitle>
              <CardDescription className="text-sm sm:text-base">Create and upload today's dishes</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleAddDish} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Dish Name</label>
                  <Input
                    type="text"
                    value={newDishName}
                    onChange={(e) => setNewDishName(e.target.value)}
                    placeholder="e.g., Paneer Curry"
                    className="text-sm sm:text-base"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newDishDescription}
                    onChange={(e) => setNewDishDescription(e.target.value)}
                    placeholder="Add ingredients or notes..."
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700 transition-colors"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Meal Type</label>
                  <select
                    value={mealType}
                    onChange={(e) => setMealType(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700 transition-colors"
                  >
                    <option value="breakfast">🌅 Breakfast</option>
                    <option value="lunch">☀️ Lunch</option>
                    <option value="dinner">🌙 Dinner</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Dish Photo</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setDishImage(e.target.files?.[0] || null)}
                    className="w-full border border-gray-200 rounded-lg p-2 text-xs sm:text-sm file:mr-2 sm:file:mr-4 file:py-2 file:px-3 sm:file:px-4 file:rounded-lg file:border-0 file:bg-emerald-100 file:text-emerald-700 hover:file:bg-emerald-200 file:cursor-pointer"
                  />
                </div>

                <Button type="submit" disabled={submitting} className="w-full h-11 bg-emerald-700 hover:bg-emerald-800 shadow-sm text-sm sm:text-base">
                  {submitting ? "Adding..." : "Add Dish"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Today's Menu */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2">
              <span className="text-2xl sm:text-3xl">🍽️</span>
              Today's Menu
            </h2>
            {menu.length === 0 ? (
              <Card className="border-gray-200 bg-white">
                <CardContent className="py-12 text-center">
                  <div className="text-4xl sm:text-5xl mb-4">🍳</div>
                  <p className="text-gray-500 text-base sm:text-lg">No dishes added yet</p>
                  <p className="text-gray-400 text-xs sm:text-sm mt-2">Add your first dish to get started</p>
                </CardContent>
              </Card>
            ) : (
              menu.map((meal) => (
                <Card key={meal.id} className="border-l-4 border-l-emerald-700 bg-white hover:shadow-md transition-shadow">
                  <CardHeader className="border-b border-gray-200">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <CardTitle className="text-lg sm:text-xl text-gray-900 flex items-center gap-2">
                        <span className="text-xl sm:text-2xl">
                          {meal.meal_type === 'breakfast' && '🌅'}
                          {meal.meal_type === 'lunch' && '☀️'}
                          {meal.meal_type === 'dinner' && '🌙'}
                        </span>
                        <span className="break-words">{meal.dishes?.name}</span>
                      </CardTitle>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-full uppercase w-fit">
                        {meal.meal_type}
                      </span>
                    </div>
                    <CardDescription className="text-sm sm:text-base mt-2 break-words">{meal.dishes?.description || 'No description available'}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">✓ Added to menu</span>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
