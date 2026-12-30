'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowTopRightOnSquareIcon, CodeBracketIcon } from '@heroicons/react/24/outline';
import type { Project } from '@/services/projects';

const MAX_TAGS = 4;

// Forma por tipo de contexto; a palavra continua ao lado
const SHAPES: Record<string, string> = {
  'Open Source': 'rounded-full bg-black',
  Trabalho: 'bg-black',
  'Source-available': 'rotate-45 bg-black',
};
const OTHER_SHAPE = 'rounded-full border-2 border-black';

const action =
  'relative z-10 size-11 flex items-center justify-center rounded-full bg-black text-white hover:bg-primary hover:text-black transition-colors';

const ProjectCard = ({ project, activeTag }: { project: Project; activeTag?: string }) => {
  // a tecnologia filtrada vem primeiro
  const tags = [...project.tags].sort(
    (a, b) => Number(b === activeTag) - Number(a === activeTag)
  );
  const extra = tags.length - MAX_TAGS;

  return (
    <article className="group relative h-full flex flex-col gap-3 rounded-xl rounded-tr-none bg-[#D9D9D9] p-4 text-black border-2 border-transparent hover:border-primary focus-within:border-primary transition-colors">
      <header className="flex items-center gap-3">
        <div className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-white">
          {project.icon && <Image fill sizes="44px" src={project.icon} alt="" />}
        </div>
        <div className="min-w-0">
          <h2 className="font-bold uppercase leading-tight truncate">
            {/* o link cobre o card inteiro */}
            <Link
              href={`/projetos/${project.slug}`}
              className="outline-none after:absolute after:inset-0">
              {project.title}
            </Link>
          </h2>
          <p className="text-xs font-bold truncate">{project.category}</p>
        </div>
      </header>

      <p className="flex flex-wrap items-center gap-x-4 text-xs text-[#555]">
        {project.context && (
          <span className="flex items-center gap-1.5">
            <span
              aria-hidden
              className={`size-2 ${SHAPES[project.context] ?? OTHER_SHAPE}`}
            />
            {project.context}
          </span>
        )}
        {project.involvement && <span>{project.involvement}</span>}
        {project.year && <span>{project.year}</span>}
      </p>

      <p className="text-sm leading-snug line-clamp-2">{project.subtitle}</p>

      {project.highlights?.[0] && (
        <p className="border-l-4 border-primary pl-2 text-sm font-bold leading-snug line-clamp-2">
          {project.highlights[0]}
        </p>
      )}

      <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Tecnologias">
        {tags.slice(0, MAX_TAGS).map((tag) => (
          <li
            key={tag}
            className={`rounded-xl px-2 py-1 text-xs font-medium transition-colors ${
              tag === activeTag ? 'bg-primary text-black' : 'bg-black text-white'
            }`}>
            {tag}
          </li>
        ))}
        {extra > 0 && (
          <li className="px-1 py-1 text-xs font-bold" title={tags.slice(MAX_TAGS).join(', ')}>
            +{extra}
          </li>
        )}
      </ul>

      {(project.status || project.links?.repo || project.links?.demo) && (
        <footer className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-xs font-bold">
            {project.status && (
              <>
                <span aria-hidden className="size-2 rounded-full bg-green-700" />
                {project.status}
              </>
            )}
          </span>
          <span className="flex gap-2">
            {project.links?.repo && (
              <a href={project.links.repo} className={action} aria-label="Ver código">
                <CodeBracketIcon className="size-5" />
              </a>
            )}
            {project.links?.demo && (
              <a href={project.links.demo} className={action} aria-label="Ver funcionando">
                <ArrowTopRightOnSquareIcon className="size-5" />
              </a>
            )}
          </span>
        </footer>
      )}
    </article>
  );
};

export default ProjectCard;
