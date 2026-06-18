import Link from "next/link"
import { Calendar } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Post } from "@/lib/notion"

type PostCardProps = {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  const formattedDate = post.published
    ? new Date(post.published).toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : ""

  return (
    <Link href={`/posts/${post.id}`}>
      <Card className="h-full transition-shadow hover:shadow-md cursor-pointer">
        <CardHeader className="gap-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            {post.category && (
              <Badge variant="secondary" className="text-xs">
                {post.category}
              </Badge>
            )}
            {formattedDate && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="size-3" />
                {formattedDate}
              </span>
            )}
          </div>
          <CardTitle className="text-lg leading-snug line-clamp-2">
            {post.title}
          </CardTitle>
          {post.tags.length > 0 && (
            <CardDescription className="flex flex-wrap gap-1">
              {post.tags.map((tag) => (
                <span key={tag} className="text-xs text-muted-foreground">
                  #{tag}
                </span>
              ))}
            </CardDescription>
          )}
        </CardHeader>
      </Card>
    </Link>
  )
}
