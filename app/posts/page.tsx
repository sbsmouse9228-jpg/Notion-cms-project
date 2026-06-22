import { getPosts } from "@/lib/notion"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { BlogList } from "@/components/blog/blog-list"

export const revalidate = 60

export default async function PostsPage() {
  const posts = await getPosts()

  const categories = Array.from(
    new Set(posts.map((p) => p.category).filter(Boolean))
  )

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-5xl">
            <div className="mb-10">
              <h1 className="text-3xl font-bold tracking-tight mb-2">블로그</h1>
              <p className="text-muted-foreground">
                개발하며 배운 것들을 기록합니다.
              </p>
            </div>
            <BlogList posts={posts} categories={categories} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
