import { Link, createFileRoute } from '@tanstack/react-router'
import { createPageMeta, createSoftwareAppJsonLd } from '../lib/seo'
import Header from '../components/Header'
import { ArrowRight, Monitor, Keyboard, Shield } from 'lucide-react'

export const Route = createFileRoute('/')({
  head: () => ({
    ...createPageMeta({
      title: 'Dead Pixel Test & Check - Free Online Screen Tool',
      description: 'Check dead pixels on your monitor, laptop, iPhone, or Android. Free online dead pixel test tool to detect and identify stuck pixels instantly.',
      path: '/',
    }),
    scripts: [createSoftwareAppJsonLd()],
  }),
  component: HomePage,
})

function HomePage() {
  return (
    <div className="min-h-dvh bg-background flex flex-col">
      <Header />
      
      {/* Hero Section - Clean, centered, tool-focused */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 md:py-24">
        <div className="max-w-2xl mx-auto text-center">
          {/* Simple icon mark */}
          <div className="inline-flex items-center justify-center size-16 rounded-lg bg-card border border-border mb-8">
            <Monitor className="size-8 text-foreground-muted" aria-hidden="true" />
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4 text-balance">
            Dead Pixel Detector
          </h1>
          
          <p className="text-lg text-foreground-muted mb-10 text-pretty max-w-lg mx-auto">
            Test your display for dead or stuck pixels. Fullscreen color cycles reveal defects on any screen.
          </p>

          {/* Primary CTA */}
          <Link
            to="/test"
            className="group inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-hover text-primary-foreground rounded-md font-medium transition-colors focus-visible:outline-none"
          >
            Start Test
            <ArrowRight className="size-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </main>

      {/* Features - Simple grid */}
      <section className="border-t border-border bg-card/50">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center justify-center size-10 rounded-md bg-background border border-border mb-3">
                <Monitor className="size-5 text-foreground-muted" aria-hidden="true" />
              </div>
              <h2 className="font-medium text-foreground mb-1">Solid Colors</h2>
              <p className="text-sm text-foreground-muted">
                Black, white, red, green, blue screens to spot defective pixels
              </p>
            </div>
            
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center justify-center size-10 rounded-md bg-background border border-border mb-3">
                <Keyboard className="size-5 text-foreground-muted" aria-hidden="true" />
              </div>
              <h2 className="font-medium text-foreground mb-1">Easy Navigation</h2>
              <p className="text-sm text-foreground-muted">
                Arrow keys, spacebar, or tap to cycle through tests
              </p>
            </div>
            
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center justify-center size-10 rounded-md bg-background border border-border mb-3">
                <Shield className="size-5 text-foreground-muted" aria-hidden="true" />
              </div>
              <h2 className="font-medium text-foreground mb-1">Private</h2>
              <p className="text-sm text-foreground-muted">
                Runs entirely in your browser. No data collected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-6 px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-foreground-muted">
          <p>Dead Pixel Detector</p>
          <div className="flex gap-6">
            <Link 
              to="/blog" 
              className="hover:text-foreground transition-colors focus-visible:outline-none"
            >
              Guides
            </Link>
            <Link 
              to="/faq" 
              className="hover:text-foreground transition-colors focus-visible:outline-none"
            >
              FAQ
            </Link>
            <Link 
              to="/about" 
              className="hover:text-foreground transition-colors focus-visible:outline-none"
            >
              About
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
