import Link from "next/link"
import { Shield, FileCheck, Clock, AlertTriangle, TrendingUp, DollarSign, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "How Trust Score Works - DwarkaCheck",
  description:
    "Learn how we calculate builder trust scores using delivery history, RERA compliance, buyer feedback, and transparency metrics.",
}

export default function TrustScorePage() {
  const factors = [
    {
      name: "Delivery Track Record",
      weight: 30,
      description:
        "On-time delivery percentage across all projects. We analyze promised vs actual possession dates for every completed project.",
      icon: <Clock className="h-5 w-5" />,
    },
    {
      name: "RERA Compliance",
      weight: 20,
      description:
        "Registration status, timeline adherence, and any violations or penalties. Full compliance across all projects is expected.",
      icon: <FileCheck className="h-5 w-5" />,
    },
    {
      name: "Buyer Feedback & Complaints",
      weight: 25,
      description:
        "Analysis of consumer forum cases, RERA complaints, and verified buyer reviews. Pattern recognition in complaint types.",
      icon: <AlertTriangle className="h-5 w-5" />,
    },
    {
      name: "Financial Stability",
      weight: 15,
      description:
        "Company financials, debt levels, and ability to complete ongoing projects. Publicly available data and credit ratings.",
      icon: <TrendingUp className="h-5 w-5" />,
    },
    {
      name: "Pricing Transparency",
      weight: 10,
      description:
        "Clarity in pricing, disclosure of all charges upfront, and consistency between advertised and final costs.",
      icon: <DollarSign className="h-5 w-5" />,
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  How Trust Score Works
                </h1>
                <p className="mt-1 text-muted-foreground">Our methodology for evaluating builders</p>
              </div>
            </div>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
              The Trust Score is a 0-100 rating that helps buyers quickly assess a builder&apos;s reliability. It&apos;s
              calculated using publicly available data and verified buyer feedback — never influenced by builder
              relationships or advertising.
            </p>
          </div>
        </section>

        {/* Score Ranges */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-foreground text-center sm:text-3xl">
              Understanding Score Ranges
            </h2>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <Card className="border-trust-high/30 bg-trust-high/5">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-trust-high bg-trust-high/10">
                      <span className="text-2xl font-bold text-trust-high">75+</span>
                    </div>
                    <span className="text-sm font-medium text-trust-high uppercase tracking-wider">Trusted</span>
                  </div>
                  <h3 className="mt-6 font-semibold text-foreground">High Trust</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Consistent delivery record, strong RERA compliance, minimal complaints, and transparent pricing.
                    Lower risk for buyers.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-trust-medium/30 bg-trust-medium/5">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-trust-medium bg-trust-medium/10">
                      <span className="text-2xl font-bold text-trust-medium">50-74</span>
                    </div>
                    <span className="text-sm font-medium text-trust-medium uppercase tracking-wider">Moderate</span>
                  </div>
                  <h3 className="mt-6 font-semibold text-foreground">Moderate Trust</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Some delays or complaints, but generally compliant. Due diligence recommended. Verify specific
                    project details.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-trust-low/30 bg-trust-low/5">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-trust-low bg-trust-low/10">
                      <span className="text-2xl font-bold text-trust-low">{"<"}50</span>
                    </div>
                    <span className="text-sm font-medium text-trust-low uppercase tracking-wider">High Risk</span>
                  </div>
                  <h3 className="mt-6 font-semibold text-foreground">Caution Required</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Significant delays, multiple complaints, or transparency issues. Extensive research and legal
                    consultation strongly advised.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Scoring Factors */}
        <section className="border-y border-border bg-card py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-foreground text-center sm:text-3xl">
              Scoring Factors & Weights
            </h2>
            <p className="mt-4 text-center text-muted-foreground">
              Each factor contributes to the overall score based on its importance to buyer protection.
            </p>

            <div className="mt-12 space-y-8">
              {factors.map((factor) => (
                <Card key={factor.name}>
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                          {factor.icon}
                        </div>
                        <span className="text-lg">{factor.name}</span>
                      </div>
                      <span className="text-lg font-bold text-accent">{factor.weight}%</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Progress value={factor.weight} className="h-2 mb-4" />
                    <p className="text-sm text-muted-foreground">{factor.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Data Sources */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-foreground text-center sm:text-3xl">Our Data Sources</h2>
            <p className="mt-4 text-center text-muted-foreground">
              We compile information from multiple verified sources to ensure accuracy.
            </p>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border p-4">
                <p className="font-medium text-foreground">Official RERA Portals</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Registration details, approved plans, and compliance records
                </p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="font-medium text-foreground">Consumer Forums</p>
                <p className="mt-1 text-sm text-muted-foreground">National and state consumer dispute records</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="font-medium text-foreground">Company Filings</p>
                <p className="mt-1 text-sm text-muted-foreground">MCA filings, annual reports, and credit ratings</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="font-medium text-foreground">Verified Buyer Feedback</p>
                <p className="mt-1 text-sm text-muted-foreground">Direct surveys and interviews with actual buyers</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="font-medium text-foreground">News & Media Reports</p>
                <p className="mt-1 text-sm text-muted-foreground">Legal cases, controversies, and announcements</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="font-medium text-foreground">Site Visits</p>
                <p className="mt-1 text-sm text-muted-foreground">Physical verification of construction progress</p>
              </div>
            </div>
          </div>
        </section>

        {/* Independence Statement */}
        <section className="border-t border-border bg-card py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <Shield className="mx-auto h-12 w-12 text-accent" />
            <h2 className="mt-6 font-serif text-2xl font-bold text-foreground sm:text-3xl">Our Independence Promise</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              DwarkaCheck is an independent, buyer-focused platform. We do not accept payments, advertising, or any form
              of compensation from builders or brokers. Our revenue comes solely from premium research services offered
              to individual buyers. Trust scores cannot be influenced or purchased.
            </p>

            <div className="mt-10">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/builders">
                  View Builder Trust Scores
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
