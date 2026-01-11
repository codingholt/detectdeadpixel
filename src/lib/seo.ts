interface PageMetaOptions {
  title: string
  description: string
  path?: string
  ogImage?: string
}

const BASE_URL = 'https://detectdeadpixel.com'

export function createPageMeta({ title, description, path = '', ogImage }: PageMetaOptions) {
  const url = `${BASE_URL}${path}`
  const fullTitle = path === '/' || path === '' 
    ? title 
    : `${title} | Dead Pixel Detector`

  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      // Open Graph
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:type', content: 'website' },
      ...(ogImage ? [{ property: 'og:image', content: `${BASE_URL}${ogImage}` }] : []),
      // Twitter
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: description },
      ...(ogImage ? [{ name: 'twitter:image', content: `${BASE_URL}${ogImage}` }] : []),
    ],
    links: [
      { rel: 'canonical', href: url },
    ],
  }
}

export function createJsonLdScript(data: object) {
  return {
    type: 'application/ld+json',
    children: JSON.stringify(data),
  }
}

export function createFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return createJsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  })
}

export function createSoftwareAppJsonLd() {
  return createJsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Dead Pixel Detector',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any (Web Browser)',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description: 'Free online tool to detect dead or stuck pixels on any display.',
  })
}

export interface ArticleJsonLdProps {
  headline: string
  datePublished: string
  images?: string[]
}

export function createArticleJsonLd({ headline, datePublished, images = [] }: ArticleJsonLdProps) {
  return createJsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    datePublished,
    image: images,
    author: {
      '@type': 'Organization',
      name: 'Dead Pixel Detector',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Dead Pixel Detector',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/logo.png`, // Assuming we have one or will have one
      },
    },
  })
}
