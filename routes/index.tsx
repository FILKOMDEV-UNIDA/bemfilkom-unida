import { createFileRoute } from '@tanstack/react-router'
import { About } from '../components/sections/home/About'
import { Hero } from '../components/sections/home/Hero'
import { InfoStrip } from '../components/sections/home/InfoStrip'
import { News } from '../components/sections/home/News'
import { Programs } from '../components/sections/home/Programs'
import { Timeline } from '../components/sections/home/Timeline'
import { VisionMission } from '../components/sections/home/VisionMission'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <>
      <Hero />
      <InfoStrip />
      <About />
      <VisionMission />
      <Programs />
      <Timeline />
      <News />
    </>
  )
}
