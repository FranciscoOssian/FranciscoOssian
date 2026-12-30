'use client';

import { Suspense, useState, useSyncExternalStore } from 'react';
import { useSearchParams } from 'next/navigation';
import { MotionConfig, motion } from 'motion/react';
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { Chips, SearchField, countValues, matches } from '@/components/common/FilterBar';
import ProjectCard from './ProjectCard';
import type { Project } from '@/services/projects';

// Tamanho da página por largura: a altura da seção não cresce com a lista
const PHONE = '(max-width: 638px)';
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(PHONE);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};
const usePageSize = () =>
  useSyncExternalStore(
    subscribe,
    () => (window.matchMedia(PHONE).matches ? 4 : 6),
    () => 6
  );

const pageButton =
  'size-11 flex items-center justify-center rounded-full border border-white/15 text-white hover:border-primary disabled:opacity-30 disabled:hover:border-white/15';

const Grid = ({ list, tag }: { list: Project[]; tag: string }) => {
  const [query, setQuery] = useState('');
  const [context, setContext] = useState('');
  const [page, setPage] = useState(0);
  const size = usePageSize();

  // O filtro de tecnologia fica na URL: /projetos?tag=C%23
  const selectTag = (value: string) => {
    const url = new URL(window.location.href);
    if (value) url.searchParams.set('tag', value);
    else url.searchParams.delete('tag');
    window.history.replaceState(null, '', url);
    setPage(0);
  };

  const filtered = list.filter(
    (p) =>
      (!tag || p.tags.includes(tag)) &&
      (!context || p.context === context) &&
      matches(query, [p.title, p.category, p.involvement, p.context, p.subtitle, ...p.tags])
  );
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const current = Math.min(page, pages - 1);
  const inPage = (i: number) => i >= current * size && i < (current + 1) * size;

  const clear = () => {
    setQuery('');
    setContext('');
    selectTag('');
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchField
          value={query}
          onChange={(v) => {
            setQuery(v);
            setPage(0);
          }}
          placeholder="Buscar projeto ou tecnologia"
        />
        <p role="status" className="text-sm text-gray-400">
          {filtered.length} {filtered.length === 1 ? 'projeto' : 'projetos'}
        </p>
      </div>
      <Chips
        label="Filtrar por tecnologia"
        allLabel="Toda tecnologia"
        options={countValues(list.map((p) => p.tags))}
        selected={tag}
        onSelect={selectTag}
      />
      <Chips
        label="Filtrar por contexto"
        allLabel="Todo contexto"
        options={countValues(list.map((p) => (p.context ? [p.context] : [])))}
        selected={context}
        onSelect={(v) => {
          setContext(v);
          setPage(0);
        }}
      />

      {!filtered.length && (
        <div className="flex flex-col items-center gap-3 py-12 text-white">
          <p>Nenhum projeto encontrado</p>
          <button type="button" onClick={clear} className="base-button font-bold px-6 min-h-11">
            Limpar filtros
          </button>
        </div>
      )}

      <ul className="grid grid-cols-3 max-internal-desktop:grid-cols-2 max-internal-phone:grid-cols-1 gap-3">
        {/* os links de todos os projetos vão no HTML (SEO) */}
        {filtered.map((project, i) => (
          <motion.li
            layout
            key={project.slug}
            className={inPage(i) ? '' : 'hidden'}
            initial={false}
            animate={{ opacity: inPage(i) ? 1 : 0, scale: inPage(i) ? 1 : 0.95 }}>
            <ProjectCard project={project} activeTag={tag} />
          </motion.li>
        ))}
      </ul>

      {pages > 1 && (
        <nav aria-label="Páginas de projetos" className="flex justify-center items-center gap-3">
          <button
            type="button"
            className={pageButton}
            disabled={current === 0}
            onClick={() => setPage(current - 1)}
            aria-label="Página anterior">
            <ArrowLeftIcon className="size-4" />
          </button>
          <span className="text-sm text-white">
            {current + 1} de {pages}
          </span>
          <button
            type="button"
            className={pageButton}
            disabled={current === pages - 1}
            onClick={() => setPage(current + 1)}
            aria-label="Próxima página">
            <ArrowRightIcon className="size-4" />
          </button>
        </nav>
      )}
    </div>
  );
};

const FromUrl = ({ list }: { list: Project[] }) => (
  <Grid list={list} tag={useSearchParams().get('tag') ?? ''} />
);

const ProjectGrid = ({ list }: { list: Project[] }) => (
  <MotionConfig reducedMotion="user">
    {/* no HTML estático a grade já sai renderizada, sem o filtro da URL */}
    <Suspense fallback={<Grid list={list} tag="" />}>
      <FromUrl list={list} />
    </Suspense>
  </MotionConfig>
);

export default ProjectGrid;
