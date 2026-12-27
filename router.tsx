import { Link, createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-[min(1320px,100%-3rem)] flex-col items-start justify-center gap-4 py-16">
      <h1 className="font-display text-4xl font-semibold text-white sm:text-6xl">
        Page not found.
      </h1>
      <Link to="/" className="inline-flex min-h-11 items-center text-[#1a7a9e] underline">
        Back to home
      </Link>
    </div>
  )
}

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    defaultNotFoundComponent: NotFound,
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
