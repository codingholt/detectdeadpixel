export interface TestColor {
  name: string
  value: string
  description: string
}

export interface TestPattern {
  name: string
  type: 'checkerboard' | 'horizontal-lines' | 'vertical-lines' | 'gradient'
  description: string
}

export const TEST_COLORS: TestColor[] = [
  {
    name: 'Red',
    value: '#FF0000',
    description: 'Red channel test for sub-pixel defects',
  },
  {
    name: 'Green',
    value: '#00FF00',
    description: 'Green channel test for sub-pixel defects',
  },
  {
    name: 'Blue',
    value: '#0000FF',
    description: 'Blue channel test for sub-pixel defects',
  },
  {
    name: 'Black',
    value: 'oklch(0.05 0.01 260)', // Near-black, warm-tinted (not pure #000)
    description: 'Solid black to detect bright stuck pixels',
  },
  {
    name: 'White',
    value: 'oklch(0.99 0.005 260)', // Near-white, warm-tinted (not pure #fff)
    description: 'Solid white to detect dead pixels',
  },
]

export const TEST_PATTERNS: TestPattern[] = [
  {
    name: 'Checkerboard',
    type: 'checkerboard',
    description: 'Alternating black and white pattern to highlight stuck pixels',
  },
  {
    name: 'Horizontal Lines',
    type: 'horizontal-lines',
    description: 'Horizontal line pattern for row defect detection',
  },
  {
    name: 'Vertical Lines',
    type: 'vertical-lines',
    description: 'Vertical line pattern for column defect detection',
  },
]

export const ALL_TESTS = [
  ...TEST_COLORS.map((c) => ({ ...c, type: 'color' as const })),
  ...TEST_PATTERNS.map((p) => ({ ...p, value: '', type: 'pattern' as const })),
]
