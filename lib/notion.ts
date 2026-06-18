import { Client, isFullPage } from "@notionhq/client"
import type { PageObjectResponse } from "@notionhq/client/build/src/api-endpoints/common"

export const notion = new Client({
  auth: process.env.NOTION_API_KEY,
})

const DATA_SOURCE_ID = process.env.NOTION_DATABASE_ID!

export type Post = {
  id: string
  title: string
  category: string
  tags: string[]
  published: string
  status: string
}

function extractPost(page: PageObjectResponse): Post {
  const props = page.properties

  const titleProp = props["Title"]
  const title =
    titleProp?.type === "title"
      ? titleProp.title.map((t) => t.plain_text).join("")
      : ""

  const categoryProp = props["Category"]
  const category =
    categoryProp?.type === "select" ? (categoryProp.select?.name ?? "") : ""

  const tagsProp = props["Tags"]
  const tags =
    tagsProp?.type === "multi_select"
      ? tagsProp.multi_select.map((t) => t.name)
      : []

  const publishedProp = props["Published"]
  const published =
    publishedProp?.type === "date" ? (publishedProp.date?.start ?? "") : ""

  const statusProp = props["Status"]
  const status =
    statusProp?.type === "select" ? (statusProp.select?.name ?? "") : ""

  return { id: page.id, title, category, tags, published, status }
}

export async function getPosts(): Promise<Post[]> {
  const response = await notion.dataSources.query({
    data_source_id: DATA_SOURCE_ID,
    filter: {
      property: "Status",
      select: { equals: "발행됨" },
    },
    sorts: [{ property: "Published", direction: "descending" }],
  })

  return response.results.filter(isFullPage).map(extractPost)
}

export async function getPostsByCategory(category: string): Promise<Post[]> {
  const response = await notion.dataSources.query({
    data_source_id: DATA_SOURCE_ID,
    filter: {
      and: [
        { property: "Status", select: { equals: "발행됨" } },
        { property: "Category", select: { equals: category } },
      ],
    },
    sorts: [{ property: "Published", direction: "descending" }],
  })

  return response.results.filter(isFullPage).map(extractPost)
}

export type PostDetail = Post & {
  markdown: string
}

export async function getPostDetail(pageId: string): Promise<PostDetail | null> {
  const [pageRes, markdownRes] = await Promise.all([
    notion.pages.retrieve({ page_id: pageId }),
    notion.pages.retrieveMarkdown({ page_id: pageId }),
  ])

  if (!isFullPage(pageRes)) return null

  const post = extractPost(pageRes)
  return { ...post, markdown: markdownRes.markdown }
}
