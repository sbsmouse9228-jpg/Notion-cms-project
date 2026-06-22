import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react"
import type { Metadata } from "next"
import { getPostDetail, getPosts } from "@/lib/notion"
import { calcReadingTime } from "@/lib/utils"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Badge } from "@/components/ui/badge"
import { MarkdownContent } from "@/components/blog/markdown-content"

export const revalidate = 60

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const post = await getPostDetail(id)
  if (!post) return { title: "글을 찾을 수 없습니다" }

  return {
    title: post.title,
    description: post.tags.length > 0 ? post.tags.join(", ") : post.category,
    openGraph: {
      title: post.title,
      type: "article",
      publishedTime: post.published,
      tags: post.tags,
    },
  }
}

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({ id: post.id }))
}

type Props = {
  params: Promise<{ id: string }>
}

export default async function PostPage({ params }: Props) {
  const { id } = await params
  const post = await getPostDetail(id)

  if (!post) notFound()

  const readingTime = calcReadingTime(post.markdown)
  const formattedDate = post.published
    ? new Date(post.published).toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : ""

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <article className="py-12 px-4">
          <div className="container mx-auto max-w-3xl">
            {/* 뒤로가기 */}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
            >
              <ArrowLeft className="size-4" />
              블로그 목록
            </Link>

            {/* 헤더 */}
            <header className="mb-10">
              {post.category && (
                <Badge variant="secondary" className="mb-4">
                  {post.category}
                </Badge>
              )}
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-snug mb-4">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                {formattedDate && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="size-4" />
                    {formattedDate}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Clock className="size-4" />
                  {readingTime}분 읽기
                </span>
                {post.tags.length > 0 && (
                  <span className="flex items-center gap-1.5 flex-wrap">
                    <Tag className="size-4" />
                    {post.tags.map((tag) => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </span>
                )}
              </div>
            </header>

            <hr className="mb-10 border-border" />

            {/* 본문 */}
            <MarkdownContent content={post.markdown} />
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
