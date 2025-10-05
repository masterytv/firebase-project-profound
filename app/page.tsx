import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h1 className="text-5xl md:text-6xl font-extrabold text-foreground text-balance">
          An Archive of the Extraordinary
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground text-pretty">
          Search and Chat with 5000+ First-Person Accounts of Near Death Experiences
        </p>
        <div className="flex items-center justify-center gap-4 pt-4">
          <Link href="/search">
            <Button size="lg" className="text-white px-8" style={{ backgroundColor: "#2563eb" }}>
              Search
            </Button>
          </Link>
          <Link href="/chat">
            <Button size="lg" variant="outline" className="px-8 bg-transparent">
              Chat
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
