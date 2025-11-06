import { createServerSupabaseClient } from "@/lib/supabase-server"
import { analyzeFeedback } from "@/lib/gemini-client"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { mealDate, dishId } = await request.json()

    const supabase = await createServerSupabaseClient()

    // Fetch all feedback for the dish on the given date
    const { data: feedbackList, error } = await supabase
      .from("ratings")
      .select("feedback, issue_description, rating")
      .eq("dish_id", dishId)
      .eq("meal_date", mealDate)

    if (error) throw error

    if (!feedbackList || feedbackList.length === 0) {
      return NextResponse.json({
        message: "No feedback found",
        analysis: null,
      })
    }

    // Extract text feedback and issues
    const feedbackTexts = feedbackList.map((f: any) => f.feedback || "").filter((f: string) => f.length > 0)

    const issueDescriptions = feedbackList
      .map((f: any) => f.issue_description || "")
      .filter((f: string) => f.length > 0)

    // Analyze feedback with Gemini
    const analysis = await analyzeFeedback(feedbackTexts, issueDescriptions)

    if (!analysis) {
      return NextResponse.json({ error: "Failed to analyze feedback" }, { status: 500 })
    }

    // Calculate statistics
    const ratings = feedbackList.map((f: any) => f.rating)
    const averageRating = ratings.reduce((a: number, b: number) => a + b, 0) / ratings.length
    const positiveCount = ratings.filter((r: number) => r >= 4).length
    const negativeCount = ratings.filter((r: number) => r <= 2).length

    // Update or create feedback analytics record
    const { data: existingAnalytics } = await supabase
      .from("feedback_analytics")
      .select("id")
      .eq("dish_id", dishId)
      .eq("meal_date", mealDate)
      .single()

    const analyticsData = {
      dish_id: dishId,
      meal_date: mealDate,
      total_ratings: feedbackList.length,
      average_rating: averageRating,
      positive_count: positiveCount,
      negative_count: negativeCount,
      common_issues: analysis.common_issues.join(", "),
      ai_summary: analysis.summary,
    }

    if (existingAnalytics) {
      await supabase.from("feedback_analytics").update(analyticsData).eq("id", existingAnalytics.id)
    } else {
      await supabase.from("feedback_analytics").insert([analyticsData])
    }

    return NextResponse.json({
      analysis,
      statistics: {
        total: feedbackList.length,
        average: averageRating.toFixed(1),
        positive: positiveCount,
        negative: negativeCount,
      },
    })
  } catch (error: any) {
    console.error("Error:", error)
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 })
  }
}
