import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BuilderCard } from "@/components/builder-card"
import { builders } from "@/lib/data"

export const metadata = {
  title: "Builders Directory - DwarkaCheck",
  description: "Verified trust scores and detailed analysis of builders on Dwarka Expressway, Gurgaon.",
}

export default function BuildersPage() {
  // Sort builders by trust score (highest first)
  const sortedBuilders = [...builders].sort((a, b) => b.trustScore - a.trustScore)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Builders Directory
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Independent trust scores based on delivery history, RERA compliance, buyer feedback, and financial
              transparency. Not influenced by marketing or broker relationships.
            </p>

            {/* Trust Score Legend */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full bg-trust-high" />
                <span className="text-sm text-muted-foreground">75+ Trusted</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full bg-trust-medium" />
                <span className="text-sm text-muted-foreground">50-74 Moderate</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full bg-trust-low" />
                <span className="text-sm text-muted-foreground">Below 50 High Risk</span>
              </div>
            </div>
          </div>
        </section>

        {/* Builders Grid */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {sortedBuilders.map((builder) => (
                <BuilderCard key={builder.id} builder={builder} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
