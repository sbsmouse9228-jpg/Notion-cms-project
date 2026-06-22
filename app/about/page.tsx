import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export const metadata: Metadata = {
  title: "소개 | 개발 블로그",
  description: "블로그 소개 페이지입니다.",
}

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight mb-6">소개</h1>

            <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6">
              <p className="text-muted-foreground leading-7">
                개발하며 배운 것들을 기록하는 기술 블로그입니다.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-3">다루는 주제</h2>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>웹 프론트엔드 (React, Next.js, TypeScript)</li>
                <li>백엔드 및 인프라</li>
                <li>개발 도구 및 워크플로우</li>
              </ul>

              <h2 className="text-xl font-semibold mt-8 mb-3">기술 스택</h2>
              <p className="text-muted-foreground leading-7">
                이 블로그는 <strong>Next.js</strong>와 <strong>Notion CMS</strong>로
                구축됐습니다. Notion에서 글을 작성하면 자동으로 블로그에 반영됩니다.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
