import Image from "next/image"
import Link from "next/link"

type Post = { slug: string; title: string; category: string; readTime: string; image: string; summary: string }

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
      <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] border border-gray-200">
        <Image src={post.image} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-105" unoptimized />
      </div>
      <div className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
        <span lang="en" className="font-bold text-[#FB430A]">{post.category}</span>
        <span className="h-px w-4 bg-gray-300" />
        <span className="text-gray-500">{post.readTime}</span>
      </div>
      <h3 className="font-display text-2xl font-bold leading-[1.1] tracking-[-0.02em] text-[#111111] transition-colors group-hover:text-[#FB430A]">
        {post.title}
      </h3>
      <p className="mt-4 mb-6 line-clamp-3 text-gray-600">{post.summary}</p>
      <span className="mt-auto inline-flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#111111] transition-colors group-hover:text-[#FB430A]">
        Yazıyı Oku
        <span className="block h-px w-6 bg-gradient-to-br from-[#FB430A] to-[#FF6B00] transition-all duration-300 group-hover:w-10" />
      </span>
    </Link>
  )
}
