import Link from "next/link"
import { Home, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center">
        <div className="text-center px-4">
          <p className="text-6xl font-bold text-muted-foreground">404</p>
          <h1 className="mt-4 font-serif text-2xl font-bold text-foreground sm:text-3xl">Page Not Found</h1>
          <p className="mt-4 text-muted-foreground max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-transparent">
              <Link href="/builders">
                <ArrowLeft className="mr-2 h-4 w-4" />
                View Builders
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
