import { Link, createFileRoute } from '@tanstack/react-router'
import { createPageMeta, createFaqJsonLd } from '../lib/seo'
import Header from '../components/Header'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const faqs = [
  {
    question: 'What is a dead pixel?',
    answer: 'A dead pixel is a pixel on your display that is permanently off (black) and no longer receives power. Dead pixels appear as small black dots on light-colored backgrounds and cannot be fixed through software methods.',
  },
  {
    question: 'What is a stuck pixel?',
    answer: 'A stuck pixel is a pixel that is permanently lit in one color (often red, green, or blue). Unlike dead pixels, stuck pixels may sometimes be fixed by running pixel-exercising patterns or gentle pressure. Stuck pixels appear as bright dots on dark backgrounds.',
  },
  {
    question: 'How do I use this tool?',
    answer: 'Click "Start Test" to enter fullscreen mode. The screen will display solid colors and patterns. Use arrow keys, spacebar, or tap the screen to cycle through each test. Look closely for any pixels that don\'t match the displayed color.',
  },
  {
    question: 'Can this tool fix dead or stuck pixels?',
    answer: 'This tool is designed for detection only, not repair. While some stuck pixels may respond to rapid color cycling, dead pixels are a hardware defect and cannot be fixed through software. If you find defective pixels on a new display, contact the manufacturer about warranty replacement.',
  },
  {
    question: 'How do I tell the difference between a dead pixel and dust?',
    answer: 'Dead or stuck pixels remain in the same screen position regardless of what\'s displayed. Dust particles on the screen surface will appear differently at various angles and can be wiped away. Try cleaning your screen first.',
  },
  {
    question: 'Is one dead pixel a defect?',
    answer: 'Most manufacturers consider a small number of dead pixels (typically 3-5+) to be within acceptable limits, especially on high-resolution displays. Check your manufacturer\'s dead pixel policy to understand their warranty terms.',
  },
  {
    question: 'Does this work on phones and tablets?',
    answer: 'Yes. The tool works on any device with a web browser. On mobile, tap the left or right side of the screen to navigate. For best results, maximize screen brightness.',
  },
  {
    question: 'What are the patterns for?',
    answer: 'Patterns like checkerboards and lines help identify stuck pixels that might be harder to see on solid colors. They can also reveal issues with specific rows or columns of pixels.',
  },
]

export const Route = createFileRoute('/faq')({
  head: () => ({
    ...createPageMeta({
      title: 'Dead Pixel Check FAQ - Common Questions Answered',
      description: 'Frequently asked questions about dead pixels, stuck pixels, and how to use our free online dead pixel test tool.',
      path: '/faq',
    }),
    scripts: [createFaqJsonLd(faqs)],
  }),
  component: FAQPage,
})

function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="min-h-dvh bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-2xl mx-auto px-4 py-12 md:py-16">
        <h1 className="text-2xl font-bold text-center mb-2 text-foreground">
          FAQ
        </h1>
        <p className="text-sm text-foreground-muted text-center mb-10">
          Common questions about dead and stuck pixels
        </p>

        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-md overflow-hidden"
            >
              <button
                onClick={() => toggleQuestion(index)}
                className="w-full px-4 py-3 min-h-[44px] flex items-center justify-between text-left hover:bg-card-hover transition-colors focus-visible:outline-none"
                aria-expanded={openIndex === index}
              >
                <span className="font-medium text-sm text-foreground pr-4">{faq.question}</span>
                <ChevronDown
                  className={`size-4 text-foreground-muted shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4 text-sm text-foreground-muted leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-foreground-muted mb-4">Ready to test your screen?</p>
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
