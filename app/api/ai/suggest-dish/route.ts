import { generateFoodSuggestion } from "@/lib/gemini-client"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { mealType, availableVeggies, pastDishes, userPreferences } = await request.json()

    const suggestion = await generateFoodSuggestion(
      mealType,
      availableVeggies || [],
      pastDishes || [],
      userPreferences || "",
    )

    if (!suggestion) {
      return NextResponse.json({ error: "Failed to generate suggestion" }, { status: 500 })
    }

    return NextResponse.json({ suggestion })
  } catch (error: any) {
    console.error("Error:", error)
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 })
  }
}
