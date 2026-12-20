// Type Imports
import type { Project } from '@/lib/projects'

// Component Imports
import Eyebrow from '@/components/shared/eyebrow/eyebrow'
import FeaturedWorkCard from './featured-work-card'
import ProjectRow from './project-row'
import { cn } from '@/lib/utils'

type FeaturedWorksProps = {
  projects: Project[]
  id?: string
  eyebrow?: string
  title?: string
  layout?: 'featured' | 'vertical'
  showBorder?: boolean
}

const FeaturedWorks = ({
  projects,
  id = 'featured-works',
  eyebrow = 'Featured works',
  title = 'These are ones that taught me the most',
  layout = 'featured',
  showBorder = true
}: FeaturedWorksProps) => {
  return (
    <section id={id} className={cn('py-8 sm:py-16 lg:py-24', showBorder && 'border-b')}>
      <div className='mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:space-y-16 lg:px-10.5'>
        <div className='space-y-2'>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className='text-2xl font-semibold md:text-3xl lg:text-4xl'>{title}</h2>
        </div>

        {layout === 'vertical' ? (
          <div className='grid gap-8 sm:grid-cols-2'>
            {projects.map(project => (
              <FeaturedWorkCard key={project.slug} project={project} variant='grid' />
            ))}
          </div>
        ) : (
          <div className='space-y-6 lg:space-y-10'>
            {projects[0] && <FeaturedWorkCard project={projects[0]} variant='hero' />}
            {projects.length > 1 && (
              <div className='divide-y'>
                {projects.slice(1).map(project => (
                  <ProjectRow key={project.slug} project={project} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default FeaturedWorks
