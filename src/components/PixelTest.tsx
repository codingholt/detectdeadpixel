import { useCallback, useEffect, useRef, useState } from 'react'
import { ALL_TESTS } from '../lib/test-colors'
import { Info } from 'lucide-react'

interface PixelTestProps {
  onExit?: () => void
}

export default function PixelTest({ onExit }: PixelTestProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showInstructions, setShowInstructions] = useState(true)
  const [testStarted, setTestStarted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const currentTest = ALL_TESTS[currentIndex]
  const totalTests = ALL_TESTS.length

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalTests)
  }, [totalTests])

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalTests) % totalTests)
  }, [totalTests])

  const enterFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) {
      try {
        await containerRef.current?.requestFullscreen()
        setIsFullscreen(true)
      } catch (err) {
        console.error('Fullscreen not supported:', err)
      }
    }
  }, [])

  const exitTest = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen()
    }
    onExit?.()
  }, [onExit])

  const startTest = useCallback(async () => {
    setShowInstructions(false)
    setTestStarted(true)
    await enterFullscreen()
  }, [enterFullscreen])

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // If instructions are showing, only allow Enter to start
      if (showInstructions) {
        if (e.key === 'Enter') {
          e.preventDefault()
          startTest()
        }
        return
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
          e.preventDefault()
          goToNext()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault()
          goToPrevious()
          break
        case 'Escape':
          e.preventDefault()
          exitTest()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goToNext, goToPrevious, exitTest, showInstructions, startTest])

  // Fullscreen change listener - exit test when user exits fullscreen
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isNowFullscreen = !!document.fullscreenElement
      setIsFullscreen(isNowFullscreen)
      
      // If user exits fullscreen during test, exit the test
      if (!isNowFullscreen && testStarted) {
        onExit?.()
      }
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [testStarted, onExit])

  // Generate pattern background
  const getBackgroundStyle = (): React.CSSProperties => {
    if (currentTest.type === 'color') {
      return { backgroundColor: currentTest.value }
    }

    switch (currentTest.type) {
      case 'pattern':
        if ('type' in currentTest && currentTest.type === 'pattern') {
          const patternType = (currentTest as { type: 'pattern'; name: string }).name.toLowerCase().replace(' ', '-')
          switch (patternType) {
            case 'checkerboard':
              return {
                backgroundImage: `
                  linear-gradient(45deg, oklch(0.05 0.01 260) 25%, transparent 25%),
                  linear-gradient(-45deg, oklch(0.05 0.01 260) 25%, transparent 25%),
                  linear-gradient(45deg, transparent 75%, oklch(0.05 0.01 260) 75%),
                  linear-gradient(-45deg, transparent 75%, oklch(0.05 0.01 260) 75%)
                `,
                backgroundSize: '20px 20px',
                backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                backgroundColor: 'oklch(0.99 0.005 260)',
              }
            case 'horizontal-lines':
              return {
                backgroundImage: 'repeating-linear-gradient(0deg, oklch(0.05 0.01 260), oklch(0.05 0.01 260) 1px, oklch(0.99 0.005 260) 1px, oklch(0.99 0.005 260) 4px)',
              }
            case 'vertical-lines':
              return {
                backgroundImage: 'repeating-linear-gradient(90deg, oklch(0.05 0.01 260), oklch(0.05 0.01 260) 1px, oklch(0.99 0.005 260) 1px, oklch(0.99 0.005 260) 4px)',
              }
          }
        }
        break
    }

    return { backgroundColor: 'oklch(0.05 0.01 260)' }
  }

  // Click anywhere to advance to next color
  const handleClick = () => {
    if (!showInstructions) {
      goToNext()
    }
  }

  // Touch to advance
  const handleTouch = (e: React.TouchEvent) => {
    if (!showInstructions) {
      e.preventDefault()
      goToNext()
    }
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 select-none cursor-pointer"
      style={getBackgroundStyle()}
      onClick={handleClick}
      onTouchEnd={handleTouch}
      role="application"
      aria-label={`Pixel test: ${currentTest.name}. Click, tap, or press space/arrows to change color. Press Escape to exit.`}
      aria-live="polite"
    >
      {/* Instructions Overlay - only shown before test starts */}
      {showInstructions && (
        <div 
          className="absolute inset-0 bg-background/90 flex items-center justify-center z-50"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-card rounded-md p-6 max-w-md mx-4 text-center border border-border">
            <Info className="size-10 text-foreground-muted mx-auto mb-4" aria-hidden="true" />
            <h2 className="text-xl font-bold mb-4 text-foreground">Dead Pixel Test</h2>
            <div className="text-left space-y-3 text-foreground-muted mb-6">
              <p><strong>Navigate:</strong> Click, tap, or use ← → ↑ ↓ arrow keys and Space</p>
              <p><strong>Exit:</strong> Press Escape or exit fullscreen</p>
            </div>
            <div className="bg-warning/10 border border-warning/30 rounded-md p-4 mb-6">
              <p className="text-warning-foreground text-sm">
                <strong>💡 Tip:</strong> Look closely for any pixels that don't match the displayed color.
              </p>
            </div>
            <button
              onClick={startTest}
              className="px-6 py-2.5 min-h-[44px] bg-primary hover:bg-primary-hover text-primary-foreground rounded-md font-medium text-sm transition-colors focus-visible:outline-none"
            >
              Start Fullscreen Test
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
