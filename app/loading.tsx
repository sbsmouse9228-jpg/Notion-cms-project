import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-border p-5 space-y-3 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-5 w-20 rounded-full bg-muted" />
        <div className="h-4 w-24 rounded bg-muted" />
      </div>
      <div className="h-5 w-full rounded bg-muted" />
      <div className="h-5 w-3/4 rounded bg-muted" />
      <div className="flex gap-2">
        <div className="h-4 w-10 rounded bg-muted" />
        <div className="h-4 w-12 rounded bg-muted" />
      </div>
    </div>
  )
}

export default function Loading() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-5xl">
            <div className="mb-10">
              <div className="h-8 w-24 rounded bg-muted animate-pulse mb-2" />
              <div className="h-4 w-48 rounded bg-muted animate-pulse" />
            </div>
            <div className="h-10 w-full rounded-lg bg-muted animate-pulse mb-6" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
