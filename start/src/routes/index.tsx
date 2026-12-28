import { createFileRoute } from '@tanstack/react-router'
import { BLOG_TITLE } from '../site'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <main>
      <h1>{BLOG_TITLE}</h1>
      <p>This is the TanStack Start foundation for the existing blog.</p>
    </main>
  )
}
