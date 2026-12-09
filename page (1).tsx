import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  Building2,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Shield,
  FileCheck,
  TrendingUp,
  DollarSign,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TrustScoreBadge } from "@/components/trust-score-badge"
import { ProjectCard } from "@/components/project-card"
import { builders, projects, getTrustScoreColor } from "@/lib/data"

interface BuilderPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return builders.map((builder) => ({
    id: builder.id,
  }))
}

export async function generateMetadata({ params }: BuilderPageProps) {
  const { id } = await params
  const builder = builders.find((b) => b.id === id)
  if (!builder) return { title: "Builder Not Found" }

  return {
    title: `${builder.name} - Trust Score & Analysis | DwarkaCheck`,
    description: `Detailed analysis of ${builder.name}: Trust Score ${builder.trustScore}/100, delivery history, RERA compliance, and buyer feedback.`,
  }
}

export default async function BuilderPage({ params }: BuilderPageProps) {
  const { id } = await params
  const builder = builders.find((b) => b.id === id)

  if (!builder) {
    notFound()
  }

  const builderProjects = projects.filter((p) => p.builderId === builder.id)

  const complianceColors = {
    Full: "bg-trust-high/10 text-trust-high border-trust-high/30",
    Partial: "bg-trust-medium/10 text-trust-medium border-trust-medium/30",
    Poor: "bg-trust-low/10 text-trust-low border-trust-low/30",
  }

  const consistencyColors = {
    Excellent: "bg-trust-high/10 text-trust-high border-trust-high/30",
    Good: "bg-trust-high/10 text-trust-high border-trust-high/30",
    Average: "bg-trust-medium/10 text-trust-medium border-trust-medium/30",
    Poor: "bg-trust-low/10 text-trust-low border-trust-low/30",
  }

  const transparencyColors = {
    High: "bg-trust-high/10 text-trust-high border-trust-high/30",
    Medium: "bg-trust-medium/10 text-trust-medium border-trust-medium/30",
    Low: "bg-trust-low/10 text-trust-low border-trust-low/30",
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Back Navigation */}
        <div className="border-b border-border">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <Button asChild variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <Link href="/builders">
                <ArrowLeft className="mr-2 h-4 w-4" />
                All Builders
              </Link>
            </Button>
          </div>
        </div>

        {/* Builder Header */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-6">
                <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-background shadow-sm">
                  <Image
                    src={builder.logo || "/placeholder.svg"}
                    alt={builder.name}
                    fill
                    className="object-contain p-3"
                  />
                </div>
                <div>
                  <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {builder.name}
                  </h1>
                  <p className="mt-1 text-muted-foreground">{builder.yearsInOperation} years in operation</p>
                </div>
              </div>
              <TrustScoreBadge score={builder.trustScore} size="lg" />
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
                      Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{builder.overview}</p>
                  </CardContent>
                </Card>

                {/* Project Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle>Project Track Record</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="rounded-lg bg-muted/50 p-4 text-center">
                        <Building2 className="mx-auto h-6 w-6 text-muted-foreground" />
                        <p className="mt-2 text-2xl font-bold">{builder.totalProjects}</p>
                        <p className="text-sm text-muted-foreground">Total Projects</p>
                      </div>
                      <div className="rounded-lg bg-trust-high/10 p-4 text-center">
                        <CheckCircle2 className="mx-auto h-6 w-6 text-trust-high" />
                        <p className="mt-2 text-2xl font-bold text-trust-high">{builder.deliveredProjects}</p>
                        <p className="text-sm text-muted-foreground">Delivered</p>
                      </div>
                      <div className="rounded-lg bg-trust-medium/10 p-4 text-center">
                        <Clock className="mx-auto h-6 w-6 text-trust-medium" />
                        <p className="mt-2 text-2xl font-bold text-trust-medium">{builder.ongoingProjects}</p>
                        <p className="text-sm text-muted-foreground">Ongoing</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Delay History */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-trust-medium" />
                      Delay History
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{builder.delayHistory}</p>
                  </CardContent>
                </Card>

                {/* Complaint Patterns */}
                {builder.complaintPatterns.length > 0 && (
                  <Card className="border-trust-low/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-trust-low">
                        <AlertTriangle className="h-5 w-5" />
                        Known Complaint Patterns
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {builder.complaintPatterns.map((complaint, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-trust-low" />
                            <span className="text-muted-foreground">{complaint}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

                {/* Projects by This Builder */}
                {builderProjects.length > 0 && (
                  <div>
                    <h2 className="mb-6 font-serif text-2xl font-bold text-foreground">
                      Projects on Dwarka Expressway
                    </h2>
                    <div className="grid gap-6 md:grid-cols-2">
                      {builderProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column - Sidebar */}
              <div className="space-y-6">
                {/* Trust Score Breakdown */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-accent" />
                      Trust Indicators
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileCheck className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">RERA Compliance</span>
                      </div>
                      <Badge variant="outline" className={complianceColors[builder.reraCompliance]}>
                        {builder.reraCompliance}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Delivery Consistency</span>
                      </div>
                      <Badge variant="outline" className={consistencyColors[builder.deliveryConsistency]}>
                        {builder.deliveryConsistency}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Pricing Transparency</span>
                      </div>
                      <Badge variant="outline" className={transparencyColors[builder.pricingTransparency]}>
                        {builder.pricingTransparency}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Why This Score */}
                <Card>
                  <CardHeader>
                    <CardTitle>Why This Score?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      The trust score of{" "}
                      <span className={`font-semibold ${getTrustScoreColor(builder.trustScore)}`}>
                        {builder.trustScore}
                      </span>{" "}
                      is calculated based on:
                    </p>
                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        Past project delivery timelines
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        RERA registration & compliance
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        Buyer complaint patterns
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        Pricing transparency
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        Financial stability indicators
                      </li>
                    </ul>
                    <Button asChild variant="link" className="mt-4 h-auto p-0 text-accent">
                      <Link href="/trust-score">Learn more about our methodology →</Link>
                    </Button>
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
