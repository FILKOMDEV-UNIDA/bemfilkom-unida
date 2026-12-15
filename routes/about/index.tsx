import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '../../components/sections/about/Hero'
import { Structure } from '../../components/sections/about/Structure'

export const Route = createFileRoute('/about/')({
  component: About,
})

function About() {
  return (
    <>
      <Hero />
      <Structure />
    </>
  )
}
