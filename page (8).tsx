import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Privacy Policy - DwarkaCheck",
  description: "Privacy policy for DwarkaCheck - how we collect, use, and protect your information.",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Privacy Policy</h1>

            <div className="mt-10 space-y-8 text-muted-foreground">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Information We Collect</h2>
                <p className="mt-2 leading-relaxed">
                  We collect information you voluntarily provide, such as your email address when subscribing to alerts.
                  We also collect anonymous usage data to improve our services.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-foreground">How We Use Your Information</h2>
                <ul className="mt-2 space-y-2 list-disc pl-5">
                  <li>To send project risk alerts and updates you&apos;ve subscribed to</li>
                  <li>To improve our website and services</li>
                  <li>To analyze usage patterns and optimize user experience</li>
                  <li>To respond to your inquiries or feedback</li>
                </ul>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-foreground">Information Sharing</h2>
                <p className="mt-2 leading-relaxed">
                  We do not sell, trade, or share your personal information with builders, brokers, or any third parties
                  for marketing purposes. We may share anonymized, aggregated data for research purposes.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-foreground">Data Security</h2>
                <p className="mt-2 leading-relaxed">
                  We implement appropriate security measures to protect your personal information. However, no method of
                  transmission over the internet is 100% secure.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-foreground">Cookies</h2>
                <p className="mt-2 leading-relaxed">
                  We use essential cookies to ensure basic functionality and analytics cookies to understand how
                  visitors use our website. You can control cookie preferences through your browser settings.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-foreground">Your Rights</h2>
                <p className="mt-2 leading-relaxed">
                  You may unsubscribe from our email communications at any time. You may request deletion of your
                  personal data by contacting us.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-foreground">Contact</h2>
                <p className="mt-2 leading-relaxed">
                  For any privacy-related questions or requests, please contact us through the website.
                </p>
              </div>

              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm">
                  <strong>Last Updated:</strong> January 2026
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
