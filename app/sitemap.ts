import type { MetadataRoute } from "next"
import { getPosts } from "@/lib/notion"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://localhost:3000"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts()

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/posts/${post.id}`,
    lastModified: post.published ? new Date(post.published) : new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  return [
    {
      url: `${SITE_URL}/posts`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...postEntries,
  ]
}
