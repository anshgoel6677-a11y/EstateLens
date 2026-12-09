import type React from "react"
import Link from "next/link"
import {
  AlertTriangle,
  IndianRupee,
  Gift,
  TrendingUp,
  Ruler,
  Calendar,
  Wrench,
  Shield,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { EmailCapture } from "@/components/email-capture"
import { buyerTraps } from "@/lib/data"

export const metadata = {
  title: "Buyer Awareness Hub - How Buyers Are Fooled | DwarkaCheck",
  description:
    "Learn about common real estate traps: hidden charges, fake promises, carpet area confusion, and how to protect yourself when buying property.",
}

const trapIcons: Record<string, React.ReactNode> = {
  "hidden-charges": <IndianRupee className="h-6 w-6" />,
  "free-offerings": <Gift className="h-6 w-6" />,
  "rent-appreciation": <TrendingUp className="h-6 w-6" />,
  "carpet-area": <Ruler className="h-6 w-6" />,
  "possession-tricks": <Calendar className="h-6 w-6" />,
  "maintenance-plc": <Wrench className="h-6 w-6" />,
}

export default function BuyerGuidePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-trust-low/10">
                <AlertTriangle className="h-6 w-6 text-trust-low" />
              </div>
              <div>
                <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  Buyer Awareness Hub
                </h1>
                <p className="mt-1 text-muted-foreground">How Buyers Are Fooled (And How to Stay Safe)</p>
              </div>
            </div>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
              Real estate is one of the biggest purchases you&apos;ll ever make. Unfortunately, it&apos;s also filled
              with traps designed to extract maximum money from unsuspecting buyers. Here&apos;s what you need to know.
            </p>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="border-b border-border py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-trust-low sm:text-3xl">20-40%</p>
                <p className="mt-1 text-sm text-muted-foreground">Hidden costs above base price</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground sm:text-3xl">30-45%</p>
                <p className="mt-1 text-sm text-muted-foreground">Loading factor in super built-up</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground sm:text-3xl">2-3%</p>
                <p className="mt-1 text-sm text-muted-foreground">Actual rental yield (not 8-10%)</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-trust-low sm:text-3xl">2-5 Yrs</p>
                <p className="mt-1 text-sm text-muted-foreground">Common possession delays</p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content - Traps */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              {buyerTraps.map((trap) => (
                <Card key={trap.id} className="border-trust-low/20 hover:border-trust-low/40 transition-colors">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-trust-low/10 text-trust-low">
                        {trapIcons[trap.id]}
                      </div>
                      <span className="text-foreground">{trap.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{trap.description}</p>

                    <Accordion type="single" collapsible>
                      <AccordionItem value="examples" className="border-b-0">
                        <AccordionTrigger className="text-sm font-medium text-trust-low hover:no-underline py-2">
                          Common Examples
                        </AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-2">
                            {trap.examples.map((example, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-trust-low" />
                                <span className="text-muted-foreground">{example}</span>
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>

                    <div className="rounded-lg bg-trust-high/10 p-4">
                      <div className="flex items-center gap-2 text-trust-high">
                        <Shield className="h-4 w-4" />
                        <p className="text-sm font-medium">How to Protect Yourself</p>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{trap.protection}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Buyer Checklist */}
        <section className="border-y border-border bg-card py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">Essential Buyer Checklist</h2>
              <p className="mt-4 text-muted-foreground">
                Before signing any agreement, make sure you&apos;ve verified these critical items.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                    1
                  </span>
                  Before Booking
                </h3>
                <ul className="space-y-3 ml-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">Verify RERA registration on official portal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">
                      Check builder&apos;s past delivery track record
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">Visit completed projects by same builder</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">
                      Talk to existing buyers in builder&apos;s projects
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">
                      Get ALL charges in writing (not just base price)
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                    2
                  </span>
                  During Agreement
                </h3>
                <ul className="space-y-3 ml-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">Read every clause (especially penalties)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">Verify carpet area vs super built-up clearly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">Get possession date with delay penalties</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">Understand force majeure clauses</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">Have a lawyer review the agreement</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                    3
                  </span>
                  Price Calculation
                </h3>
                <ul className="space-y-3 ml-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">Calculate total cost including all charges</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">Compare per sq.ft. on carpet area basis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">Factor in registration, stamp duty, GST</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">Budget for interior costs (₹1500-4000/sq.ft.)</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-trust-low text-white text-xs font-bold">
                    !
                  </span>
                  Red Flags to Watch
                </h3>
                <ul className="space-y-3 ml-8">
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 mt-0.5 text-trust-low shrink-0" />
                    <span className="text-sm text-muted-foreground">Pressure to book immediately with discounts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 mt-0.5 text-trust-low shrink-0" />
                    <span className="text-sm text-muted-foreground">Guaranteed rental returns or buyback</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 mt-0.5 text-trust-low shrink-0" />
                    <span className="text-sm text-muted-foreground">Unwillingness to show approved plans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 mt-0.5 text-trust-low shrink-0" />
                    <span className="text-sm text-muted-foreground">Cash payment requests or undisclosed amounts</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-muted/50 p-8 sm:p-12">
              <div className="text-center">
                <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">Research Before You Buy</h2>
                <p className="mt-4 text-muted-foreground">
                  Use our tools to verify builders and understand project risks before making any decision.
                </p>
              </div>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/builders">
                    Check Builder Trust Scores
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="bg-transparent">
                  <Link href="/rera">Understand RERA Protection</Link>
                </Button>
              </div>

              <div className="mt-10 max-w-lg mx-auto">
                <p className="text-sm text-muted-foreground text-center mb-4">
                  Get alerts about project risks and updates
                </p>
                <EmailCapture />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
