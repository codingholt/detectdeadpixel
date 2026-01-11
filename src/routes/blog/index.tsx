import { createFileRoute, Link } from '@tanstack/react-router'
import { createPageMeta } from '../../lib/seo'
import { blogPosts } from '../../lib/blog-data'
import { ArrowRight, BookOpen } from 'lucide-react'
import Header from '../../components/Header'

export const Route = createFileRoute('/blog/')({
  head: () => ({
    ...createPageMeta({
      title: 'Display Tech Guides & Dead Pixel Articles',
      description: 'Learn about screen defects, dead pixels, and how to maintain your displays with our expert guides.',
      path: '/blog',
    }),
  }),
  component: BlogIndex,
})

function BlogIndex() {
  return (
    <div className="min-h-dvh bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center size-12 rounded-lg bg-card border border-border mb-6">
              <BookOpen className="size-6 text-foreground-muted" aria-hidden="true" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
              Display Guides
            </h1>
            <p className="text-lg text-foreground-muted max-w-xl mx-auto">
              Expert advice on screen maintenance, defect detection, and hardware troubleshooting.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group block p-6 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
              >
                <div className="flex flex-col h-full">
                  <h2 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-foreground-muted mb-4 flex-1">
                    {post.description}
                  </p>
                  <div className="flex items-center text-sm font-medium text-primary mt-auto">
                    Read Article
                    <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* Footer Reuse or component extraction later */}
      <footer className="border-t border-border py-6 px-4 mt-auto">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-foreground-muted">
          <p>© {new Date().getFullYear()} Dead Pixel Detector</p>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <Link to="/test" className="hover:text-foreground transition-colors">Test</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
