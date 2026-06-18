import Link from "next/link"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/40 py-8 mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>© {year} 개발 블로그. Powered by Notion CMS.</p>
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:text-foreground transition-colors">
            홈
          </Link>
          <span>·</span>
          <Link href="/posts" className="hover:text-foreground transition-colors">
            블로그
          </Link>
        </div>
      </div>
    </footer>
  )
}
