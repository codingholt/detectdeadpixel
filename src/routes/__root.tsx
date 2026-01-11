import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Dead Pixel Detector - Free Online Screen Test Tool' },
      { name: 'description', content: 'Test your monitor for dead or stuck pixels with our free online tool. Cycle through solid colors and patterns to identify display defects on any device.' },
      { name: 'theme-color', content: '#0f172a' },
      // Open Graph
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Dead Pixel Detector' },
      { property: 'og:title', content: 'Dead Pixel Detector - Free Online Screen Test Tool' },
      { property: 'og:description', content: 'Test your monitor for dead or stuck pixels with our free online tool.' },
      // Twitter Card
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Dead Pixel Detector - Free Online Screen Test Tool' },
      { name: 'twitter:description', content: 'Test your monitor for dead or stuck pixels with our free online tool.' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.png' },
    ],
    scripts: [
      {
        src: 'https://analytics.detectdeadpixel.com/script.js',
        defer: true,
        'data-website-id': '3ed5d723-4b14-4888-bbf0-3790187f93e5',
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Dead Pixel Detector',
          url: 'https://deadpixeldetector.com',
          description: 'Free online tool to detect dead or stuck pixels on your screen.',
          publisher: {
            '@type': 'Organization',
            name: 'Dead Pixel Detector',
          },
        }),
      },
    ],
  }),
  component: RootComponent,
  shellComponent: RootDocument,
})

function RootComponent() {
  return <Outlet />
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-dvh bg-background text-foreground">
        {children}
        <Scripts />
      </body>
    </html>
  )
}
