import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

interface PageHeaderProps {
  title: string
  description?: string
  onLogout?: () => void
}

export function PageHeader({ title, description, onLogout }: PageHeaderProps) {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900">{title}</h1>
        {description && (
          <p className="text-gray-600 mt-1">{description}</p>
        )}
      </div>
      {onLogout && (
        <Button variant="outline" onClick={onLogout}>
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      )}
    </div>
  )
}
