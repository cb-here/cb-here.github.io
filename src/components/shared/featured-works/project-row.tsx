import Link from 'next/link'

import { ArrowRightIcon } from 'lucide-react'

import type { Project } from '@/lib/projects'

import { Badge } from '@/components/ui/badge'
import TechLogo from './tech-logo'

const ProjectRow = ({ project }: { project: Project }) => {
  return (
    <Link
      href={project.href}
      target='_blank'
      rel='noopener noreferrer'
      className='group flex items-start gap-4 py-5 sm:items-center sm:gap-6 sm:py-6'
    >
      <div className='bg-background flex size-12 shrink-0 items-center justify-center self-start rounded-xl border sm:hidden'>
        <img src={project.logo} alt={`${project.title} logo`} className='size-7' />
      </div>
      <div className='hidden w-48 shrink-0 overflow-hidden rounded-xl border sm:block'>
        <img
          src={project.image ?? project.logo}
          alt={project.title}
          className='aspect-16/10 w-full object-cover transition-transform duration-300 group-hover:scale-105'
        />
      </div>

      <div className='min-w-0 flex-1 space-y-2'>
        <div className='flex flex-wrap items-center gap-2.5'>
          <h3 className='text-lg leading-tight font-medium md:text-xl'>{project.title}</h3>
          <Badge variant='outline' className='rounded-full border-(--background-darker) bg-(--background-darker)'>
            {project.status}
          </Badge>
        </div>
        <p className='text-muted-foreground line-clamp-2 text-sm sm:text-base'>{project.description}</p>
        <div className='flex items-center gap-1'>
          {project.tools.map(tool => (
            <TechLogo key={tool} name={tool} />
          ))}
        </div>
      </div>

      <div className='bg-card dark:border-accent-foreground/10 hidden size-11 shrink-0 items-center justify-center rounded-full border shadow-md sm:flex'>
        <span className='bg-accent text-background dark:text-accent-foreground flex size-7 items-center justify-center overflow-hidden rounded-full'>
          <span className='relative block size-4'>
            <ArrowRightIcon className='absolute inset-0 size-4 -rotate-45 transition-transform duration-400 ease-in-out group-hover:translate-x-5 group-hover:-translate-y-5' />
            <ArrowRightIcon className='absolute inset-0 size-4 -translate-x-5 translate-y-5 -rotate-45 transition-transform duration-400 ease-in-out group-hover:translate-x-0 group-hover:translate-y-0' />
          </span>
        </span>
      </div>
      <span className='sr-only'>View project: {project.title}</span>
    </Link>
  )
}

export default ProjectRow
