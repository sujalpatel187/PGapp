interface StatCardProps {
  label: string
  value: string | number
  color?: "blue" | "purple" | "emerald" | "red"
}

export function StatCard({ label, value, color = "blue" }: StatCardProps) {
  const colorClasses = {
    blue: "bg-blue-50 border-blue-200 text-blue-700",
    purple: "bg-purple-50 border-purple-200 text-purple-700",
    emerald: "bg-emerald-50 border-emerald-200 text-emerald-700",
    red: "bg-red-50 border-red-200 text-red-700",
  }

  const valueColorClasses = {
    blue: "text-blue-800",
    purple: "text-purple-800",
    emerald: "text-emerald-800",
    red: "text-red-800",
  }

  return (
    <div className={`${colorClasses[color]} p-4 rounded-lg border`}>
      <p className="text-sm font-medium mb-1">{label}</p>
      <p className={`text-3xl font-bold ${valueColorClasses[color]}`}>{value}</p>
    </div>
  )
}
