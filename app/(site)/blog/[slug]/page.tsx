import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { buttonVariants } from '@/components/ui/button'
import { formatPostDate, getPost, posts } from '@/lib/blog'
import { cn } from '@/lib/utils'

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return { title: post.title, description: post.excerpt }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  return (
    <article className="container-lux py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <Link href="/blog" className="text-sm text-primary underline-offset-4 hover:underline">
          Back to all articles
        </Link>
        <p className="eyebrow mt-8 text-gold">{formatPostDate(post.date)}</p>
        <h1 className="mt-3 text-4xl leading-tight text-primary md:text-5xl">{post.title}</h1>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl bg-secondary">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-10 flex flex-col gap-5 leading-relaxed text-foreground/90 md:text-lg">
          {post.body.map((b, i) => (
            <section key={i} className="flex flex-col gap-3">
              {b.heading && <h2 className="font-serif text-2xl text-primary md:text-3xl">{b.heading}</h2>}
              <p>{b.text}</p>
            </section>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start gap-4 rounded-3xl bg-secondary p-8">
          <h2 className="font-serif text-2xl text-primary">Ready to plan your look?</h2>
          <p className="text-muted-foreground">Book a trial or your wedding appointment with our team.</p>
          <Link href="/book" className={cn(buttonVariants(), 'rounded-full px-8')}>
            Book Appointment
          </Link>
        </div>
      </div>
    </article>
  )
}