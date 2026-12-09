import Link from "next/link"
import { Shield } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-accent" />
              <span className="text-lg font-semibold">DwarkaCheck</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Independent, buyer-focused real estate intelligence for Dwarka Expressway.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Research</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/builders" className="text-sm text-muted-foreground hover:text-foreground">
                  Builders Directory
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-sm text-muted-foreground hover:text-foreground">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/rera" className="text-sm text-muted-foreground hover:text-foreground">
                  RERA Data
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Learn</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/buyer-guide" className="text-sm text-muted-foreground hover:text-foreground">
                  Buyer Awareness Hub
                </Link>
              </li>
              <li>
                <Link href="/trust-score" className="text-sm text-muted-foreground hover:text-foreground">
                  Trust Score Methodology
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/disclaimer" className="text-sm text-muted-foreground hover:text-foreground">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-xs text-muted-foreground">
            <strong>Disclaimer:</strong> DwarkaCheck is an independent buyer-focused platform. We do not promote or sell
            any property. All information is for educational purposes. Always verify with official sources before making
            any purchase decision.
          </p>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} DwarkaCheck. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
