import { createFileRoute, notFound, Link } from '@tanstack/react-router'
import { createPageMeta, createArticleJsonLd } from '../../lib/seo'
import { blogPosts } from '../../lib/blog-data'
import { ArrowLeft, Monitor, CheckCircle, AlertTriangle } from 'lucide-react'
import Header from '../../components/Header'

export const Route = createFileRoute('/blog/$slug')({
  loader: ({ params: { slug } }) => {
    const post = blogPosts.find((p) => p.slug === slug)
    if (!post) throw notFound()
    return { post }
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post
    if (!post) return {}
    return {
      ...createPageMeta({
        title: post.title,
        description: post.description,
        path: `/blog/${post.slug}`,
      }),
      scripts: [
        createArticleJsonLd({
          headline: post.title,
          datePublished: post.date,
          // images: [], // Add if we have images
        }),
      ],
    }
  },
  component: BlogPost,
})

function BlogPost() {
  const { post } = Route.useLoaderData()

  return (
    <div className="min-h-dvh bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 px-4 py-16">
        <article className="max-w-3xl mx-auto">
          {/* Breadcrumbs / Back */}
          <Link 
            to="/blog" 
            className="inline-flex items-center text-sm text-foreground-muted hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="mr-1 size-4" />
            Back to Guides
          </Link>

          {/* Header */}
          <header className="mb-10">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-foreground-muted">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              <span>•</span>
              <span>Guide</span>
            </div>
          </header>

          {/* Callout / CTA */}
          <div className="my-10 p-6 bg-card border border-border rounded-lg flex items-start gap-4">
            <div className="p-2 bg-primary/10 text-primary rounded-md shrink-0">
              <Monitor className="size-6" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Ready to test your screen?</h3>
              <p className="text-foreground-muted text-sm mb-4">
                Our free tool cycles through colors to help you spot dead or stuck pixels instantly.
              </p>
              <Link
                to="/test"
                className="inline-flex items-center justify-center px-4 py-2 bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-medium rounded-md transition-colors"
              >
                Start Pixel Test
              </Link>
            </div>
          </div>

          {/* Content */}
          <div 
            className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: post.content || '' }} 
          />

        </article>
      </main>

      <footer className="border-t border-border py-8 px-4 mt-auto">
        <div className="max-w-4xl mx-auto flex justify-center">
            <Link to="/test" className="text-foreground-muted hover:text-foreground text-sm">
                Open Dead Pixel Detector Tool
            </Link>
        </div>
      </footer>
    </div>
  )
}
