import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Disclaimer - DwarkaCheck",
  description: "Legal disclaimer and terms of use for DwarkaCheck real estate intelligence platform.",
}

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Disclaimer</h1>

            <div className="mt-10 prose prose-neutral max-w-none">
              <div className="space-y-6 text-muted-foreground">
                <div>
                  <h2 className="text-lg font-semibold text-foreground">Independent Platform</h2>
                  <p className="mt-2 leading-relaxed">
                    DwarkaCheck is an independent buyer-focused research platform. We are not affiliated with, endorsed
                    by, or connected to any builder, developer, broker, or real estate agent. We do not sell, promote,
                    or market any property.
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-foreground">Information Accuracy</h2>
                  <p className="mt-2 leading-relaxed">
                    While we strive to provide accurate and up-to-date information, DwarkaCheck makes no warranties or
                    representations about the completeness, accuracy, reliability, or suitability of the information
                    contained on this website. All information is provided &quot;as is&quot; without warranty of any
                    kind.
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-foreground">Trust Scores</h2>
                  <p className="mt-2 leading-relaxed">
                    Trust Scores are calculated using our proprietary methodology based on publicly available
                    information and buyer feedback. These scores represent our independent assessment and should not be
                    the sole basis for any investment decision. Scores may change as new information becomes available.
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-foreground">Not Financial or Legal Advice</h2>
                  <p className="mt-2 leading-relaxed">
                    Content on this website is for informational and educational purposes only. It does not constitute
                    financial, legal, or investment advice. Always consult with qualified professionals (lawyers,
                    financial advisors, chartered accountants) before making any property purchase decision.
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-foreground">Third-Party Information</h2>
                  <p className="mt-2 leading-relaxed">
                    We compile information from various public sources including RERA portals, company filings, news
                    reports, and buyer feedback. We are not responsible for any errors or omissions in these source
                    materials.
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-foreground">Limitation of Liability</h2>
                  <p className="mt-2 leading-relaxed">
                    DwarkaCheck shall not be liable for any direct, indirect, incidental, consequential, or punitive
                    damages arising from your use of or reliance on any information provided on this website.
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-foreground">Verification Responsibility</h2>
                  <p className="mt-2 leading-relaxed">
                    Users are strongly advised to independently verify all information through official sources (RERA
                    portals, builder offices, legal documentation) before making any purchase decision. Property
                    purchases involve significant financial risk.
                  </p>
                </div>

                <div className="rounded-lg bg-muted p-4">
                  <p className="text-sm">
                    <strong>Last Updated:</strong> January 2026
                  </p>
                  <p className="text-sm mt-2">
                    By using this website, you acknowledge that you have read, understood, and agree to be bound by this
                    disclaimer.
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
