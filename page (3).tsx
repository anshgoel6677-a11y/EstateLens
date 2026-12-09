import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  MapPin,
  Calendar,
  IndianRupee,
  Building2,
  AlertCircle,
  CheckCircle2,
  Clock,
  FileCheck,
  Home,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TrustScoreBadge } from "@/components/trust-score-badge"
import { projects, builders } from "@/lib/data"

interface ProjectPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)
  if (!project) return { title: "Project Not Found" }

  return {
    title: `${project.name} by ${project.builderName} | DwarkaCheck`,
    description: `${project.name} in ${project.sector}: ${project.priceRange}, RERA ${project.reraStatus}. Realistic possession: ${project.realisticPossession}.`,
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)

  if (!project) {
    notFound()
  }

  const builder = builders.find((b) => b.id === project.builderId)

  const statusColors = {
    Upcoming: "bg-chart-2/10 text-chart-2 border-chart-2/30",
    Ongoing: "bg-trust-medium/10 text-trust-medium border-trust-medium/30",
    Launched: "bg-trust-high/10 text-trust-high border-trust-high/30",
  }

  const reraStatusColors = {
    Approved: "bg-trust-high/10 text-trust-high border-trust-high/30",
    Pending: "bg-trust-medium/10 text-trust-medium border-trust-medium/30",
    Expired: "bg-trust-low/10 text-trust-low border-trust-low/30",
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Back Navigation */}
        <div className="border-b border-border">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <Button asChild variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <Link href="/projects">
                <ArrowLeft className="mr-2 h-4 w-4" />
                All Projects
              </Link>
            </Button>
          </div>
        </div>

        {/* Project Header */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="outline" className={statusColors[project.status]}>
                  {project.status}
                </Badge>
                <Badge variant="outline" className={reraStatusColors[project.reraStatus]}>
                  RERA {project.reraStatus}
                </Badge>
              </div>

              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {project.name}
                  </h1>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-muted-foreground">by</span>
                    <Link
                      href={`/builders/${project.builderId}`}
                      className="font-medium text-foreground hover:text-accent transition-colors"
                    >
                      {project.builderName}
                    </Link>
                    {builder && <TrustScoreBadge score={builder.trustScore} size="sm" showLabel={false} />}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{project.sector}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <IndianRupee className="h-4 w-4 text-muted-foreground" />
                    <span>{project.priceRange}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Left Column - Main Info */}
              <div className="lg:col-span-2 space-y-8">
                {/* Overview */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-accent" />
                      Project Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{project.overview}</p>
                  </CardContent>
                </Card>

                {/* Possession Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-accent" />
                      Possession Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="rounded-lg bg-muted/50 p-4">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Launch Date</p>
                        <p className="mt-1 font-semibold">{project.launchDate}</p>
                      </div>
                      <div className="rounded-lg bg-trust-medium/10 p-4">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Promised Possession</p>
                        <p className="mt-1 font-semibold text-trust-medium">{project.promisedPossession}</p>
                      </div>
                      <div className="rounded-lg bg-trust-high/10 p-4">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Realistic Estimate</p>
                        <p className="mt-1 font-semibold text-trust-high">{project.realisticPossession}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">
                      <strong>Note:</strong> Realistic possession date is based on builder&apos;s track record and
                      current construction progress.
                    </p>
                  </CardContent>
                </Card>

                {/* Configurations & Pricing */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Home className="h-5 w-5 text-accent" />
                      Configurations & Pricing
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.configurations.map((config) => (
                        <Badge key={config} variant="secondary" className="text-sm">
                          {config}
                        </Badge>
                      ))}
                    </div>
                    <div className="mt-4 rounded-lg bg-muted/50 p-4">
                      <p className="text-sm text-muted-foreground">Price Range</p>
                      <p className="mt-1 text-xl font-semibold">{project.priceRange}</p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        *Prices are indicative. Always verify all-inclusive costs including PLC, parking, GST, and other
                        charges.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Amenities */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-accent" />
                      Amenities
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.amenities.map((amenity) => (
                        <Badge key={amenity} variant="outline" className="bg-card">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">
                      <strong>Reality Check:</strong> Verify which amenities are confirmed vs. planned. Clubhouse and
                      recreational facilities are often completed years after possession.
                    </p>
                  </CardContent>
                </Card>

                {/* Risks & Red Flags */}
                {project.risks.length > 0 && (
                  <Card className="border-trust-low/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-trust-low">
                        <AlertCircle className="h-5 w-5" />
                        Key Risks & Red Flags
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {project.risks.map((risk, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-trust-low" />
                            <span className="text-muted-foreground">{risk}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Right Column - Sidebar */}
              <div className="space-y-6">
                {/* RERA Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileCheck className="h-5 w-5 text-accent" />
                      RERA Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Registration Number</p>
                      <p className="mt-1 font-mono text-sm">{project.reraNumber}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Status</span>
                      <Badge variant="outline" className={reraStatusColors[project.reraStatus]}>
                        {project.reraStatus}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Valid Until</span>
                      <span className="text-sm font-medium">{project.reraValidity}</span>
                    </div>
                    <Button asChild variant="link" className="h-auto p-0 text-accent">
                      <Link href="/rera">Learn what RERA protects →</Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* Builder Quick Info */}
                {builder && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Builder Profile</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{builder.name}</span>
                        <TrustScoreBadge score={builder.trustScore} size="sm" showLabel={false} />
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">{builder.yearsInOperation} years in operation</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-trust-high" />
                          <span className="text-muted-foreground">{builder.deliveredProjects} projects delivered</span>
                        </div>
                      </div>

                      <Button asChild variant="outline" className="w-full bg-transparent">
                        <Link href={`/builders/${builder.id}`}>View Full Builder Profile</Link>
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {/* Disclaimer */}
                <Card className="bg-muted/50">
                  <CardContent className="p-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      <strong>Disclaimer:</strong> Information is compiled from public sources and buyer feedback.
                      Always verify with the builder and check official RERA portal before making any purchase decision.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
