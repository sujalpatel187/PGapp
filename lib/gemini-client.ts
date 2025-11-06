import { generateText, generateObject } from "ai"
import { google } from "@ai-sdk/google"
import { z } from "zod"

const model = google("gemini-2.5-flash")

export const feedbackAnalysisSchema = z.object({
  summary: z.string().describe("A concise summary of the overall feedback"),
  common_issues: z.array(z.string()).describe("List of common issues mentioned"),
  positive_points: z.array(z.string()).describe("Positive aspects mentioned"),
  recommendations: z.array(z.string()).describe("Recommendations for improvement"),
  sentiment: z.enum(["positive", "neutral", "negative"]).describe("Overall sentiment of feedback"),
})

export async function analyzeFeedback(feedbackList: string[], issueDescriptions: string[] = []) {
  try {
    const combinedFeedback = feedbackList.join("\n- ")
    const issues = issueDescriptions.length > 0 ? `\nIssues reported:\n- ${issueDescriptions.join("\n- ")}` : ""

    const prompt = `Analyze this food feedback from PG residents and provide insights:

Feedback:
- ${combinedFeedback}
${issues}

Provide a structured analysis of the feedback.`

    const result = await generateObject({
      model,
      schema: feedbackAnalysisSchema,
      prompt,
    })

    return result.object
  } catch (error) {
    console.error("Error analyzing feedback:", error)
    return null
  }
}

export async function generateFoodSuggestion(
  mealType: string,
  availableVeggies: string[],
  pastDishes: string[],
  userPreferences = "",
) {
  try {
    const prompt = `You are a PG food manager. Suggest a new ${mealType} dish based on:
- Available vegetables: ${availableVeggies.join(", ")}
- Recently served dishes: ${pastDishes.join(", ")}
${userPreferences ? `- User preferences: ${userPreferences}` : ""}

Provide a practical dish name and simple recipe that uses the available ingredients.`

    const { text } = await generateText({
      model,
      prompt,
      temperature: 0.7,
    })

    return text
  } catch (error) {
    console.error("Error generating suggestion:", error)
    return null
  }
}
