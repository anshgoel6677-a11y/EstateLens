import Link from "next/link"
import { FileCheck, Shield, AlertTriangle, CheckCircle2, XCircle, Info, ExternalLink, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { projects } from "@/lib/data"

export const metadata = {
  title: "RERA Intelligence - DwarkaCheck",
  description:
    "Understand what RERA protects and what it doesn't. RERA status for all Dwarka Expressway projects with timeline analysis.",
}

export default function RERAPage() {
  const reraStatusColors = {
    Approved: "bg-trust-high/10 text-trust-high border-trust-high/30",
    Pending: "bg-trust-medium/10 text-trust-medium border-trust-medium/30",
    Expired: "bg-trust-low/10 text-trust-low border-trust-low/30",
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <FileCheck className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  RERA Intelligence
                </h1>
                <p className="mt-1 text-muted-foreground">Real Estate Regulatory Authority</p>
              </div>
            </div>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
              RERA was created to protect home buyers, but understanding what it actually covers — and what it
              doesn&apos;t — is crucial before making a purchase decision.
            </p>
          </div>
        </section>

        {/* What RERA Does Section */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* What RERA Protects */}
              <Card className="border-trust-high/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-trust-high">
                    <CheckCircle2 className="h-5 w-5" />
                    What RERA Protects
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-trust-high" />
                    <div>
                      <p className="font-medium text-foreground">Project Registration Mandate</p>
                      <p className="text-sm text-muted-foreground">
                        All projects above 500 sq.m. or 8 units must register with RERA before advertising or selling.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-trust-high" />
                    <div>
                      <p className="font-medium text-foreground">Carpet Area Disclosure</p>
                      <p className="text-sm text-muted-foreground">
                        Builders must sell on carpet area basis, not super built-up area. Clear area definitions
                        required.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-trust-high" />
                    <div>
                      <p className="font-medium text-foreground">70% Funds in Escrow</p>
                      <p className="text-sm text-muted-foreground">
                        70% of buyer payments must go to an escrow account, used only for that specific project.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-trust-high" />
                    <div>
                      <p className="font-medium text-foreground">Delay Compensation</p>
                      <p className="text-sm text-muted-foreground">
                        If possession is delayed, buyers can claim interest at SBI&apos;s highest lending rate +2%.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-trust-high" />
                    <div>
                      <p className="font-medium text-foreground">5-Year Defect Liability</p>
                      <p className="text-sm text-muted-foreground">
                        Builders must fix structural defects free of cost for 5 years after possession.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* What RERA Does NOT Protect */}
              <Card className="border-trust-low/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-trust-low">
                    <XCircle className="h-5 w-5" />
                    What RERA Does NOT Protect
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-trust-low" />
                    <div>
                      <p className="font-medium text-foreground">Quality of Construction</p>
                      <p className="text-sm text-muted-foreground">
                        RERA doesn&apos;t set quality standards. A RERA-registered project can still have poor
                        construction quality.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-trust-low" />
                    <div>
                      <p className="font-medium text-foreground">Price Reasonability</p>
                      <p className="text-sm text-muted-foreground">
                        RERA doesn&apos;t regulate pricing. Builders can charge any price they want.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-trust-low" />
                    <div>
                      <p className="font-medium text-foreground">Hidden Charges</p>
                      <p className="text-sm text-muted-foreground">
                        PLC, parking, club membership, and other charges beyond base price aren&apos;t fully regulated.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-trust-low" />
                    <div>
                      <p className="font-medium text-foreground">Rental Returns & Appreciation</p>
                      <p className="text-sm text-muted-foreground">
                        Any promises about rental income or property appreciation are not RERA&apos;s concern.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-trust-low" />
                    <div>
                      <p className="font-medium text-foreground">Market Conditions</p>
                      <p className="text-sm text-muted-foreground">
                        If property values fall or the area doesn&apos;t develop as promised, RERA won&apos;t help.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Common Misunderstandings */}
        <section className="border-y border-border bg-card py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-10">
              <AlertTriangle className="h-6 w-6 text-trust-medium" />
              <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                Common Misunderstandings About RERA
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-trust-low">
                    <Info className="h-5 w-5" />
                    <p className="font-medium">Myth</p>
                  </div>
                  <p className="mt-2 text-foreground">&quot;RERA registration means the project is safe.&quot;</p>
                  <div className="mt-4 flex items-center gap-2 text-trust-high">
                    <Shield className="h-5 w-5" />
                    <p className="font-medium">Reality</p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    RERA registration is mandatory. It doesn&apos;t validate builder quality, financial health, or
                    project viability.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-trust-low">
                    <Info className="h-5 w-5" />
                    <p className="font-medium">Myth</p>
                  </div>
                  <p className="mt-2 text-foreground">&quot;RERA will get me my money back if delayed.&quot;</p>
                  <div className="mt-4 flex items-center gap-2 text-trust-high">
                    <Shield className="h-5 w-5" />
                    <p className="font-medium">Reality</p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    RERA can order compensation, but enforcement is slow. Many cases take years. Getting actual refunds
                    is difficult if builder has no funds.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-trust-low">
                    <Info className="h-5 w-5" />
                    <p className="font-medium">Myth</p>
                  </div>
                  <p className="mt-2 text-foreground">&quot;The RERA deadline is the actual possession date.&quot;</p>
                  <div className="mt-4 flex items-center gap-2 text-trust-high">
                    <Shield className="h-5 w-5" />
                    <p className="font-medium">Reality</p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    RERA deadlines are often extended. Builders can apply for extensions with valid reasons. Always
                    check builder&apos;s actual delivery history.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* RERA Status of Projects */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                  RERA Status: Dwarka Expressway Projects
                </h2>
                <p className="mt-2 text-muted-foreground">Promised vs. realistic possession timelines</p>
              </div>
              <Button asChild variant="outline" className="hidden sm:inline-flex bg-transparent">
                <Link href="/projects">
                  View All Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-3 px-4 text-left text-sm font-semibold text-foreground">Project</th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-foreground">Builder</th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-foreground">RERA Number</th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-foreground">Status</th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-foreground">Valid Until</th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-foreground">Promised</th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-foreground">Realistic</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <tr key={project.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="py-4 px-4">
                        <Link
                          href={`/projects/${project.id}`}
                          className="font-medium text-foreground hover:text-accent transition-colors"
                        >
                          {project.name}
                        </Link>
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">{project.builderName}</td>
                      <td className="py-4 px-4">
                        <code className="text-xs bg-muted px-2 py-1 rounded font-mono">{project.reraNumber}</code>
                      </td>
                      <td className="py-4 px-4">
                        <Badge variant="outline" className={reraStatusColors[project.reraStatus]}>
                          {project.reraStatus}
                        </Badge>
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">{project.reraValidity}</td>
                      <td className="py-4 px-4 text-sm text-trust-medium">{project.promisedPossession}</td>
                      <td className="py-4 px-4 text-sm font-medium text-trust-high">{project.realisticPossession}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 text-center sm:hidden">
              <Button asChild variant="outline">
                <Link href="/projects">View All Projects</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* How to Verify RERA */}
        <section className="border-t border-border bg-card py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-foreground text-center sm:text-3xl">
              How to Verify RERA Registration
            </h2>
            <p className="mt-4 text-center text-muted-foreground">Always verify project details on official portals</p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground font-semibold text-sm">
                  1
                </div>
                <div>
                  <p className="font-medium text-foreground">Visit the Haryana RERA Portal</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Go to{" "}
                    <a
                      href="https://haryanarera.gov.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline inline-flex items-center gap-1"
                    >
                      haryanarera.gov.in <ExternalLink className="h-3 w-3" />
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground font-semibold text-sm">
                  2
                </div>
                <div>
                  <p className="font-medium text-foreground">Search by RERA Number or Project Name</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Enter the RERA registration number provided by the builder or search by project/builder name.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground font-semibold text-sm">
                  3
                </div>
                <div>
                  <p className="font-medium text-foreground">Verify Key Details</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Check project name, builder name, land details, approved plans, completion date, and any complaints
                    filed.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground font-semibold text-sm">
                  4
                </div>
                <div>
                  <p className="font-medium text-foreground">Check for Extensions or Modifications</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Look for any timeline extensions, plan modifications, or pending legal cases against the project.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
