import { Link, createFileRoute } from '@tanstack/react-router'
import { BPH, DIVISIONS } from '../../data/about'
import { Proker } from '../../components/proker/Proker'

export const Route = createFileRoute('/about/$slug')({
  component: DivisionProker,
})

function DivisionProker() {
  const { slug } = Route.useParams()
  const division = [BPH, ...DIVISIONS].find((item) => item.id === slug)

  if (!division) {
    return (
      <div className="mx-auto w-[min(1320px,100%-3rem)] py-8">
        <h1 className="font-display text-4xl font-semibold">Division not found</h1>
        <Link to="/about" className="mt-6 inline-flex min-h-11 items-center text-[#1a7a9e] underline">
          Kembali ke About
        </Link>
      </div>
    )
  }

  return <Proker division={division} />
}
