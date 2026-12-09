import { cn } from "@/lib/utils"
import { getTrustScoreColor, getTrustScoreLabel } from "@/lib/data"

interface TrustScoreBadgeProps {
  score: number
  size?: "sm" | "md" | "lg"
  showLabel?: boolean
}

export function TrustScoreBadge({ score, size = "md", showLabel = true }: TrustScoreBadgeProps) {
  const sizeClasses = {
    sm: "h-12 w-12 text-lg",
    md: "h-16 w-16 text-xl",
    lg: "h-24 w-24 text-3xl",
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={cn(
          "flex items-center justify-center rounded-full border-4 font-bold",
          sizeClasses[size],
          score >= 75
            ? "border-trust-high bg-trust-high/10 text-trust-high"
            : score >= 50
              ? "border-trust-medium bg-trust-medium/10 text-trust-medium"
              : "border-trust-low bg-trust-low/10 text-trust-low",
        )}
      >
        {score}
      </div>
      {showLabel && (
        <span className={cn("text-xs font-medium", getTrustScoreColor(score))}>{getTrustScoreLabel(score)}</span>
      )}
    </div>
  )
}
