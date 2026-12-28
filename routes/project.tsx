import { createFileRoute } from '@tanstack/react-router'
import { Intro } from '../components/sections/project/Intro'
import { Submit } from '../components/sections/project/Submit'
import { projectPageCopy } from '../data/project'

export const Route = createFileRoute('/project')({
  head: () => ({
    meta: [
      { title: projectPageCopy.meta.title },
      { name: 'description', content: projectPageCopy.meta.description },
      { property: 'og:title', content: projectPageCopy.meta.title },
      { property: 'og:description', content: projectPageCopy.meta.description },
    ],
  }),
  component: Project,
})

function Project() {
  return (
    <>
      <Intro />
      <Submit />
    </>
  )
}
