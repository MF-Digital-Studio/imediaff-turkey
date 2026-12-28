import type { MetadataRoute } from "next"
import { BLOG_POSTS } from "@/lib/blog-data"
import { EVENTS } from "@/lib/events"
import { SITE_URL } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/brands",
    "/talent",
    "/affiliate-programs",
    "/tiktok-shop",
    "/events",
    "/blog",
    "/contact",
    "/kvkk",
    ...EVENTS.map((event) => `/events/${event.slug}`),
    ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
  ]

  return paths.map((path) => ({ url: `${SITE_URL}${path}` }))
}
