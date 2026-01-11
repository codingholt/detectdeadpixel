import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { createPageMeta } from '../lib/seo'
import PixelTest from '../components/PixelTest'

export const Route = createFileRoute('/test')({
  head: () => ({
    ...createPageMeta({
      title: 'Pixel Test',
      description: 'Run a full-screen test to check your display for dead or stuck pixels. Navigate through solid colors and patterns using keyboard or touch.',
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
