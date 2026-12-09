import Link from "next/link"
import { ArrowRight, Shield, Search, AlertTriangle, TrendingUp, FileCheck, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BuilderCard } from "@/components/builder-card"
import { EmailCapture } from "@/components/email-capture"
import { builders } from "@/lib/data"

export default function HomePage() {
  const featuredBuilders = builders.slice(0, 3)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm">
                <Shield className="h-4 w-4 text-accent" />
                <span className="text-muted-foreground">Independent Buyer Protection Platform</span>
              </div>

              <div className="mt-16 sm:mt-20">
                <div className="inline-flex items-center gap-2 rounded-full bg-trust-high px-4 py-1.5 text-sm font-medium text-white">
                  <span>🟢</span>
                  <span>Now Live: Dwarka Expressway Intelligence</span>
                </div>
              </div>

              <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
                Before You Buy on Dwarka Expressway — Check the Reality.
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-balance">
                Builder history, project status, RERA data, and hidden risks — all in one place. Make informed
                decisions, not expensive mistakes.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/builders">
                    Check Builder Trust Score
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/projects">Explore Projects</Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  size="lg"
                  className="text-trust-low hover:text-trust-low hover:bg-trust-low/10"
                >
                  <Link href="/buyer-guide">Avoid Buyer Traps</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-trust-low">₹50L+</p>
                <p className="mt-1 text-sm text-muted-foreground">Average loss from wrong decisions</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-foreground">2-5 Years</p>
                <p className="mt-1 text-sm text-muted-foreground">Common possession delays</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-foreground">40%</p>
                <p className="mt-1 text-sm text-muted-foreground">Hidden costs beyond base price</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-trust-high">6+</p>
                <p className="mt-1 text-sm text-muted-foreground">Builders analyzed in detail</p>
              </div>
            </div>
          </div>
        </section>

        {/* How We Protect You Section */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                How This Platform Protects You
              </h2>
              <p className="mt-4 text-muted-foreground">
                We analyze what brokers won&apos;t tell you and builders hide from you.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-3">
              <Card className="border-2 border-transparent transition-all hover:border-accent/20">
                <CardContent className="p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <Search className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-foreground">Builder Trust Scores</h3>
                  <p className="mt-2 text-muted-foreground">
                    0-100 scores based on delivery history, RERA compliance, buyer complaints, and pricing transparency.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-transparent transition-all hover:border-accent/20">
                <CardContent className="p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <FileCheck className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-foreground">RERA Intelligence</h3>
                  <p className="mt-2 text-muted-foreground">
                    Real RERA status, validity, promised vs actual timelines, and what RERA really protects (and
                    doesn&apos;t).
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-transparent transition-all hover:border-accent/20">
                <CardContent className="p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <AlertTriangle className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-foreground">Risk Identification</h3>
                  <p className="mt-2 text-muted-foreground">
                    Hidden charges, delay patterns, quality issues, and legal disputes — exposed before you invest.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Builders Section */}
        <section className="border-t border-border bg-card py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Featured Builders
                </h2>
                <p className="mt-2 text-muted-foreground">Trust scores based on real data, not marketing claims.</p>
              </div>
              <Button asChild variant="outline" className="hidden sm:inline-flex bg-transparent">
                <Link href="/builders">
                  View All Builders
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredBuilders.map((builder) => (
                <BuilderCard key={builder.id} builder={builder} />
              ))}
            </div>

            <div className="mt-8 text-center sm:hidden">
              <Button asChild variant="outline">
                <Link href="/builders">
                  View All Builders
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Why Buyers Lose Money Section */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Why Buyers Lose Money
              </h2>
              <p className="mt-4 text-muted-foreground">Common traps that cost lakhs — and how to avoid them.</p>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="bg-trust-low/5 border-trust-low/20">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-trust-low/10">
                      <TrendingUp className="h-5 w-5 text-trust-low" />
                    </div>
                    <h3 className="font-semibold text-foreground">Hidden Charges</h3>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    PLC, EDC/IDC, club fees, parking — adds 20-40% to advertised price.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-trust-low/5 border-trust-low/20">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-trust-low/10">
                      <AlertTriangle className="h-5 w-5 text-trust-low" />
                    </div>
                    <h3 className="font-semibold text-foreground">Possession Delays</h3>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Average 2-5 year delays. EMIs paid for empty plots while renting elsewhere.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-trust-low/5 border-trust-low/20">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-trust-low/10">
                      <Users className="h-5 w-5 text-trust-low" />
                    </div>
                    <h3 className="font-semibold text-foreground">False Promises</h3>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Unrealistic rental yields, appreciation claims, and guaranteed buybacks never honored.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 text-center">
              <Button
                asChild
                variant="outline"
                className="border-trust-low/30 text-trust-low hover:bg-trust-low/10 hover:text-trust-low bg-transparent"
              >
                <Link href="/buyer-guide">
                  Learn How to Protect Yourself
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Email Capture Section */}
        <section className="border-t border-border bg-card py-20">
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Get Project Risk Alerts
            </h2>
            <p className="mt-4 text-muted-foreground">
              Stay informed about delays, legal issues, and red flags for projects you&apos;re tracking.
            </p>
            <div className="mt-8">
              <EmailCapture />
            </div>
            <p className="mt-4 text-xs text-muted-foreground">No spam. Only important updates. Unsubscribe anytime.</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
