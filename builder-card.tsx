import Link from "next/link"
import Image from "next/image"
import { Building2, Clock, CheckCircle2, AlertTriangle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { TrustScoreBadge } from "@/components/trust-score-badge"
import type { Builder } from "@/lib/data"

interface BuilderCardProps {
  builder: Builder
}

export function BuilderCard({ builder }: BuilderCardProps) {
  return (
    <Link href={`/builders/${builder.id}`}>
      <Card className="group h-full transition-all duration-200 hover:shadow-lg hover:border-accent/30">
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-lg bg-muted">
                <Image
                  src={builder.logo || "/placeholder.svg"}
                  alt={builder.name}
                  fill
                  className="object-contain p-2"
                />
              </div>
              <div>
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  {builder.name}
                </h3>
                <p className="text-sm text-muted-foreground">{builder.yearsInOperation} years in operation</p>
              </div>
            </div>
            <TrustScoreBadge score={builder.trustScore} size="sm" />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div className="rounded-lg bg-muted/50 p-3">
              <Building2 className="mx-auto h-5 w-5 text-muted-foreground" />
              <p className="mt-1 text-lg font-semibold">{builder.totalProjects}</p>
              <p className="text-xs text-muted-foreground">Total Projects</p>
            </div>
            <div className="rounded-lg bg-muted/50 p-3">
              <CheckCircle2 className="mx-auto h-5 w-5 text-trust-high" />
              <p className="mt-1 text-lg font-semibold">{builder.deliveredProjects}</p>
              <p className="text-xs text-muted-foreground">Delivered</p>
            </div>
            <div className="rounded-lg bg-muted/50 p-3">
              <Clock className="mx-auto h-5 w-5 text-trust-medium" />
              <p className="mt-1 text-lg font-semibold">{builder.ongoingProjects}</p>
              <p className="text-xs text-muted-foreground">Ongoing</p>
            </div>
          </div>

          {builder.complaintPatterns.length > 0 && (
            <div className="mt-4 flex items-start gap-2 rounded-lg bg-trust-low/10 p-3">
              <AlertTriangle className="h-4 w-4 shrink-0 text-trust-low mt-0.5" />
              <p className="text-xs text-muted-foreground">{builder.complaintPatterns[0]}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
