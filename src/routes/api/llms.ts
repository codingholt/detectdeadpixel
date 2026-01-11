import { createAPIFileRoute } from '@tanstack/react-start/api'

const LLMS_TXT = `# Dead Pixel Detector

> A free, browser-based tool to detect dead or stuck pixels on any display.

## Site Overview
Dead Pixel Detector helps users identify display defects without installing software. It displays solid colors and patterns in fullscreen mode, making it easy to spot pixels that don't match.

## Key Pages

### Home (/)
Landing page with feature overview and "Start Test" call-to-action.

### Pixel Test (/test)
The main testing interface. Displays fullscreen solid colors (black, white, red, green, blue) and patterns (checkerboard, horizontal lines, vertical lines).

Controls:
- Keyboard: Arrow keys or Space to navigate, F for fullscreen, Escape to exit
- Touch: Tap left/right sides of screen to navigate

### FAQ (/faq)
Frequently asked questions about dead pixels, stuck pixels, and how to use the tool.

### About (/about)
Information about what the tool does and privacy policy (no data collection).

## Key Facts

1. Dead pixels are permanently off (black) and cannot be fixed through software
2. Stuck pixels are permanently lit in one color and may sometimes be fixed
3. This tool is for detection only — it does not claim to repair pixels
4. Works on any device with a web browser (monitors, laptops, phones, tablets)
5. No installation or downloads required
6. No user data is collected

## Technical Details
- Built with TanStack Start (React framework with SSR)
- Fullscreen API for distraction-free testing
- Accessible with keyboard navigation and ARIA labels
- SEO optimized with structured data (JSON-LD)
`

export const APIRoute = createAPIFileRoute('/api/llms')({
  GET: () => {
    return new Response(LLMS_TXT, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    })
  },
})
