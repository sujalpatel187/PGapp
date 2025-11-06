"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star } from "lucide-react"

interface RatingModalProps {
  meal: any
  user: any
  supabase: any
  onSubmit: () => void
  onCancel: () => void
}

export function RatingModal({ meal, user, supabase, onSubmit, onCancel }: RatingModalProps) {
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [hasIssue, setHasIssue] = useState(false)
  const [issueDescription, setIssueDescription] = useState("")
  const [issueImage, setIssueImage] = useState<File | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!meal || !user || rating === 0) return

    setSubmitting(true)
    try {
      // Check if user already submitted feedback for this dish today
      const { data: existingFeedback } = await supabase
        .from("ratings")
        .select("id")
        .eq("user_id", user.id)
        .eq("dish_id", meal.dish_id)
        .eq("meal_date", meal.meal_date)
        .single()

      if (existingFeedback) {
        alert("You have already submitted feedback for this dish today!")
        setSubmitting(false)
        return
      }

      let issueImageUrl = null

      // Upload issue image if provided
      if (issueImage && hasIssue) {
        const { data, error } = await supabase.storage
          .from("food_issues")
          .upload(`${Date.now()}-${issueImage.name}`, issueImage)

        if (error) throw error

        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
        issueImageUrl = `${supabaseUrl}/storage/v1/object/public/food_issues/${data.path}`
      }

      // Insert rating
      const { error } = await supabase.from("ratings").insert([
        {
          user_id: user.id,
          dish_id: meal.dish_id,
          meal_date: meal.meal_date,
          rating,
          feedback,
          has_issue: hasIssue,
          issue_image_url: issueImageUrl,
          issue_description: issueDescription,
        },
      ])

      if (error) throw error

      // Trigger AI analysis
      await fetch("/api/analyze-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mealDate: meal.meal_date,
          dishId: meal.dish_id,
        }),
      })

      onSubmit()
    } catch (err) {
      console.error("Error submitting rating:", err)
      alert("Error submitting rating")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-white">
        <CardHeader className="border-b border-gray-200 sticky top-0 bg-white z-10">
          <CardTitle className="text-lg sm:text-xl break-words">Rate: {meal.dishes?.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div>
            <label className="block text-sm font-medium mb-2">Rating (0-5 stars)</label>
            <div className="flex gap-2 flex-wrap">
              {[0, 1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="text-2xl sm:text-3xl touch-manipulation"
                  type="button"
                >
                  <Star className={`w-8 h-8 sm:w-10 sm:h-10 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Feedback</label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700 transition-colors"
              rows={3}
              placeholder="Share your feedback..."
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="hasIssue"
              checked={hasIssue}
              onChange={(e) => setHasIssue(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-emerald-700 focus:ring-emerald-700"
            />
            <label htmlFor="hasIssue" className="text-sm font-medium">
              There's an issue with the food
            </label>
          </div>

          {hasIssue && (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">Issue Description</label>
                <textarea
                  value={issueDescription}
                  onChange={(e) => setIssueDescription(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700 transition-colors"
                  rows={2}
                  placeholder="Describe the issue..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Upload issue photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setIssueImage(e.target.files?.[0] || null)}
                  className="w-full border border-gray-200 rounded-lg p-2 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-emerald-100 file:text-emerald-700 hover:file:bg-emerald-200 file:cursor-pointer"
                />
              </div>
            </>
          )}

          <div className="flex flex-col sm:flex-row gap-2 pt-4">
            <Button
              onClick={handleSubmit}
              disabled={submitting || rating === 0}
              className="flex-1 h-11 bg-emerald-700 hover:bg-emerald-800 disabled:bg-gray-400"
            >
              {submitting ? "Submitting..." : "Submit"}
            </Button>
            <Button
              variant="outline"
              onClick={onCancel}
              className="flex-1 h-11 bg-transparent"
            >
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
