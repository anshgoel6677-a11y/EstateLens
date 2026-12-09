import Link from "next/link"
import { MapPin, Calendar, IndianRupee, AlertCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Project } from "@/lib/data"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const statusColors = {
    Upcoming: "bg-chart-2/10 text-chart-2 border-chart-2/30",
    Ongoing: "bg-trust-medium/10 text-trust-medium border-trust-medium/30",
    Launched: "bg-trust-high/10 text-trust-high border-trust-high/30",
  }

  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="group h-full transition-all duration-200 hover:shadow-lg hover:border-accent/30">
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Badge variant="outline" className={statusColors[project.status]}>
                {project.status}
              </Badge>
              <h3 className="mt-2 font-semibold text-foreground group-hover:text-accent transition-colors">
                {project.name}
              </h3>
              <p className="text-sm text-muted-foreground">by {project.builderName}</p>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{project.sector}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <IndianRupee className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{project.priceRange}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Possession: {project.realisticPossession}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1">
            {project.configurations.map((config) => (
              <Badge key={config} variant="secondary" className="text-xs">
                {config}
              </Badge>
            ))}
          </div>

          {project.risks.length > 0 && (
            <div className="mt-4 flex items-start gap-2 rounded-lg bg-trust-low/10 p-3">
              <AlertCircle className="h-4 w-4 shrink-0 text-trust-low mt-0.5" />
              <p className="text-xs text-muted-foreground line-clamp-2">{project.risks[0]}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
