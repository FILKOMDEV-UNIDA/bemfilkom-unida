import { createFileRoute } from '@tanstack/react-router'
import { EventList } from '../components/sections/events/EventList'
import { Intro } from '../components/sections/events/Intro'
import { eventsPageCopy } from '../data/eventsPage'

export const Route = createFileRoute('/events')({
  head: () => ({
    meta: [
      { title: eventsPageCopy.meta.title },
      { name: 'description', content: eventsPageCopy.meta.description },
      { property: 'og:title', content: eventsPageCopy.meta.title },
      { property: 'og:description', content: eventsPageCopy.meta.description },
    ],
  }),
  component: Events,
})

function Events() {
  return (
    <>
      <Intro />
      <EventList />
    </>
  )
}
