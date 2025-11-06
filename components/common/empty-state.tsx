import { Card, CardContent } from "@/components/ui/card"

interface EmptyStateProps {
  icon: string
  message: string
  description?: string
}

export function EmptyState({ icon, message, description }: EmptyStateProps) {
  return (
    <Card className="border-gray-200 bg-white">
      <CardContent className="py-12 text-center">
        <div className="text-5xl mb-4">{icon}</div>
        <p className="text-gray-500 text-lg">{message}</p>
        {description && (
          <p className="text-gray-400 text-sm mt-2">{description}</p>
        )}
      </CardContent>
    </Card>
  )
}
