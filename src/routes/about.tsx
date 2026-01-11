import { Link, createFileRoute } from '@tanstack/react-router'
import { createPageMeta } from '../lib/seo'
import Header from '../components/Header'
import { Monitor, Zap, Shield, AlertTriangle } from 'lucide-react'

export const Route = createFileRoute('/about')({
  head: () => ({
    ...createPageMeta({
      title: 'About',
      description: 'Learn about Dead Pixel Detector, a free online tool to help you identify dead or stuck pixels on any display.',
      path: '/about',
    }),
  }),
  component: AboutPage,
})

function AboutPage() {
  return (
    <div className="min-h-dvh bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-2xl mx-auto px-4 py-12 md:py-16">
        <h1 className="text-2xl font-bold text-center mb-10 text-foreground">
          About
        </h1>

        <div className="space-y-6">
          <section className="bg-card border border-border rounded-md p-5">
            <div className="flex items-start gap-3">
              <div className="size-9 shrink-0 bg-background border border-border rounded-md flex items-center justify-center">
                <Monitor className="size-4 text-foreground-muted" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-medium text-foreground mb-1">What is this?</h2>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  Dead Pixel Detector is a free browser-based tool to help you identify dead or stuck pixels on any display — monitor, laptop, phone, or tablet. No downloads required.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-card border border-border rounded-md p-5">
            <div className="flex items-start gap-3">
              <div className="size-9 shrink-0 bg-background border border-border rounded-md flex items-center justify-center">
                <Zap className="size-4 text-foreground-muted" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-medium text-foreground mb-1">How it works</h2>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  The tool displays solid colors (black, white, red, green, blue) and patterns that cover your entire screen. By examining each screen carefully, you can spot pixels that don't match — these are likely dead or stuck.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-card border border-border rounded-md p-5">
            <div className="flex items-start gap-3">
              <div className="size-9 shrink-0 bg-background border border-border rounded-md flex items-center justify-center">
                <Shield className="size-4 text-foreground-muted" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-medium text-foreground mb-1">Privacy</h2>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  This tool runs entirely in your browser. We don't collect personal data, require login, or track usage. Your screen test is completely private.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-warning/10 border border-warning/30 rounded-md p-5">
            <div className="flex items-start gap-3">
              <div className="size-9 shrink-0 bg-warning/20 border border-warning/30 rounded-md flex items-center justify-center">
                <AlertTriangle className="size-4 text-warning" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-medium text-warning-foreground mb-1">Disclaimer</h2>
                <p className="text-sm text-warning-foreground/80 leading-relaxed">
                  This tool is for <strong>detection only</strong>. Dead pixels are typically permanent hardware defects and cannot be fixed through software. If you find defective pixels on a new display, contact your manufacturer about warranty options.
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/test"
            className="inline-block px-5 py-2.5 min-h-[44px] bg-primary hover:bg-primary-hover text-primary-foreground rounded-md font-medium text-sm transition-colors focus-visible:outline-none"
          >
            Start Test
          </Link>
        </div>
      </main>
    </div>
  )
}
