import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function Loading() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <article className="py-12 px-4">
          <div className="container mx-auto max-w-3xl animate-pulse">
            <div className="h-4 w-24 rounded bg-muted mb-8" />
            <div className="mb-10 space-y-4">
              <div className="h-5 w-16 rounded-full bg-muted" />
              <div className="h-9 w-full rounded bg-muted" />
              <div className="h-9 w-2/3 rounded bg-muted" />
              <div className="flex gap-4">
                <div className="h-4 w-28 rounded bg-muted" />
                <div className="h-4 w-32 rounded bg-muted" />
              </div>
            </div>
            <hr className="mb-10 border-border" />
            <div className="space-y-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-4 rounded bg-muted"
                  style={{ width: `${75 + Math.random() * 25}%` }}
                />
              ))}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
