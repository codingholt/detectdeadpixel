import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { createPageMeta } from '../lib/seo'
import PixelTest from '../components/PixelTest'

export const Route = createFileRoute('/test')({
  head: () => ({
    ...createPageMeta({
      title: 'Dead Pixel Test - Check Your Screen Now',
      description: 'Free dead pixel test to check your monitor, laptop, or phone screen. Cycle through colors to detect dead and stuck pixels online.',
      path: '/test',
    }),
  }),
  component: TestPage,
})

function TestPage() {
  const navigate = useNavigate()

  const handleExit = () => {
    navigate({ to: '/' })
  }

  return <PixelTest onExit={handleExit} />
}
