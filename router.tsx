import { Link, createRouter as createTanStackRouter, type ErrorComponentProps } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

function StatusPage({
  code,
  title,
  description,
  children,
}: {
  code: string
  title: string
  description: string
  children?: React.ReactNode
}) {
  return (
    <div className="mx-auto flex min-h-[70vh] w-[min(1320px,100%-3rem)] flex-col items-start justify-center gap-5 py-16">
      <span className="font-mono text-sm font-semibold tracking-[0.18em] text-[#1a7a9e]">
        {code}
      </span>
      <h1 className="font-display text-[clamp(2.25rem,8vw,4.5rem)] leading-[1.05] font-semibold text-white sm:text-6xl">
        {title}
      </h1>
      <p className="max-w-xl text-base leading-[1.6] text-silver sm:text-lg">{description}</p>
      {children && <div className="mt-2 flex flex-wrap items-center gap-3">{children}</div>}
    </div>
  )
}

function NotFound() {
  return (
    <div className="mx-auto flex min-h-[calc(100svh-10rem)] w-[min(1320px,100%-3rem)] flex-col items-center justify-center py-12 text-center">
      <span className="font-display text-[clamp(8rem,32vw,26rem)] leading-[0.8] font-bold tracking-[-0.04em] text-white">
        4<span className="text-[#1a7a9e]">0</span>4
      </span>
      <h1 className="mt-8 font-display text-2xl font-semibold text-white sm:text-4xl">
        Page not found.
      </h1>
      <p className="mt-3 max-w-md text-base text-silver">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-11 items-center rounded-full bg-ocean px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1a7a9e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
      >
        Back to home
      </Link>
    </div>
  )
}

function ErrorPage({ reset }: ErrorComponentProps) {
  return (
    <StatusPage
      code="ERROR"
      title="Something went wrong."
      description="The connection dropped or this page could not be loaded. Try again, or head back to the home page."
    >
      <button
        type="button"
        onClick={reset}
        className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-ocean px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1a7a9e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
      >
        Try again
      </button>
      <Link
        to="/"
        className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-6 text-sm font-semibold text-white transition-colors hover:border-aqua hover:text-aqua focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
      >
        Back to home
      </Link>
    </StatusPage>
  )
}

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    defaultNotFoundComponent: NotFound,
    defaultErrorComponent: ErrorPage,
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
