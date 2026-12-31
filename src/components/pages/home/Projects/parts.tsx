import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { ChevronDownIcon, ChevronRightIcon, StarIcon } from '@heroicons/react/24/solid';
import Sparks from '@/components/common/Sparks';
import type { Project } from '@/services/projects';

export const Badge = ({ children, large }: { children: string; large?: boolean }) => (
  <span
    className={`flex w-fit items-center gap-1.5 rounded-full bg-primary font-bold leading-none text-black ${
      large ? 'h-7 px-3 text-[13px]' : 'h-[22px] px-2.5 text-xs'
    }`}>
    <StarIcon className="size-3.5" />
    {children}
  </span>
);

const Icon = ({ project, className }: { project: Project; className: string }) => (
  <span className={`relative block shrink-0 overflow-hidden bg-[#0b0d0e] ${className}`}>
    {project.icon && <Image fill sizes="96px" src={project.icon} alt="" className="object-cover" />}
  </span>
);

// cantos em leque inclinado para fora; o do meio é simétrico e reto
const SPARKS = [
  { variant: 'fan', box: '-left-[34px] -top-[42px]', turn: '-rotate-45' },
  { variant: 'symmetric', box: 'left-1/2 -top-[48px] -translate-x-1/2', turn: '' },
  { variant: 'fan', box: '-right-[34px] -top-[42px] -scale-x-100', turn: '-rotate-45' },
] as const;

export const Card = ({
  project,
  position,
  selected,
  sparks,
  onSelect,
  onHover,
}: {
  project: Project;
  position: number;
  selected: boolean;
  sparks: boolean;
  onSelect: () => void;
  onHover: (hovering: boolean) => void;
}) => (
  <div
    className="relative h-full"
    onPointerEnter={(e) => e.pointerType === 'mouse' && onHover(true)}
    onPointerLeave={() => onHover(false)}>
    {sparks && (
      <span aria-hidden className={`pointer-events-none absolute ${SPARKS[position].box}`}>
        <Sparks
          variant={SPARKS[position].variant}
          className={`block h-10 w-14 ${SPARKS[position].turn}`}
        />
      </span>
    )}
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`group flex h-full min-h-[152px] w-full flex-col rounded-2xl border-2 border-transparent bg-[#d2d4d6] px-3 pb-3 pt-2 text-left text-black transition ${
        selected ? '' : 'hover:-translate-y-1 hover:shadow-[0_0_0_3px_#24612b]'
      }`}>
      <Badge>Em destaque</Badge>
      <span className="mt-4 flex w-full items-start gap-5 px-2 max-internal-desktop:gap-3 max-internal-desktop:px-0">
        <Icon
          project={project}
          className="size-[88px] rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 max-internal-desktop:size-14"
        />
        <span className="min-w-0 pt-0.5">
          <span className="block text-lg font-bold leading-6">{project.title}</span>
          <span className="mt-1.5 text-[13px] leading-[19px] line-clamp-3">{project.subtitle}</span>
        </span>
      </span>
    </button>
    {selected && (
      <motion.span
        aria-hidden
        layoutId="project-ring"
        transition={{ type: 'spring', bounce: 0.25, duration: 0.55 }}
        className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#b4f4b9] shadow-[0_0_0_5px_#24612b]"
      />
    )}
  </div>
);

// celular: linha compacta, o esqueleto do acordeão
export const Row = ({
  project,
  selected,
  onSelect,
}: {
  project: Project;
  selected: boolean;
  onSelect: () => void;
}) => (
  <button
    type="button"
    aria-expanded={selected}
    onClick={onSelect}
    className={`flex min-h-[88px] w-full items-center gap-4 rounded-2xl border-2 px-4 text-left text-black transition-colors ${
      selected
        ? 'border-[#b4f4b9] bg-primary shadow-[0_0_0_4px_#24612b]'
        : 'border-transparent bg-[#d2d4d6]'
    }`}>
    <Icon project={project} className="size-12 rounded-xl" />
    <span className="min-w-0">
      <span className="block font-bold leading-5">{project.title}</span>
      <span className="block truncate text-[13px]">{project.category}</span>
      <span className="block truncate text-xs text-black/60">
        {[project.involvement, project.context].filter(Boolean).join(', ')}
      </span>
    </span>
  </button>
);

// ícone do painel: chega "voando" da direção de onde veio o clique
export const Art = ({
  project,
  active,
  from,
  className,
}: {
  project: Project;
  active: boolean;
  from: { x: number; y: number };
  className: string;
}) => (
  <div className={`flex items-center justify-center ${className}`}>
    <motion.span
      className="relative block aspect-square w-[58%] max-w-[220px] overflow-hidden rounded-[32px]"
      initial={false}
      animate={
        active
          ? { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }
          : { opacity: 0, ...from, scale: 0.4, rotate: from.x < 0 ? -12 : 12 }
      }
      transition={active ? { type: 'spring', bounce: 0.35, duration: 0.7 } : { duration: 0 }}>
      {project.icon && (
        <Image
          fill
          sizes="220px"
          src={project.icon}
          alt={`Ícone do projeto ${project.title}`}
          className="object-cover"
        />
      )}
    </motion.span>
  </div>
);

export const Info = ({ project, active }: { project: Project; active: boolean }) => (
  <>
    <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
      {project.tags.slice(0, 4).map((tag, i) => (
        <motion.li
          key={tag}
          initial={false}
          animate={{ scale: active ? 1 : 0 }}
          transition={{ duration: active ? 0.3 : 0, delay: active ? 0.15 + i * 0.1 : 0 }}
          className="flex h-9 items-center rounded-full border border-white/15 bg-[#0c0e0f] px-3.5 text-xs font-medium text-white">
          {tag}
        </motion.li>
      ))}
    </ul>
    <Link
      href={`/projetos/${project.slug}`}
      className="group flex min-h-11 w-fit items-center gap-3 text-sm text-white hover:text-primary transition-colors">
      <span className="underline underline-offset-4">Ver mais detalhes</span>
      <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
    </Link>
  </>
);


const Summary = ({ project }: { project: Project }) => (
  <div className="flex flex-col gap-2.5 px-4 pb-4 pt-1">
    <p className="text-xs text-secondary">
      {[project.category, project.involvement, project.context, project.year, project.status]
        .filter(Boolean)
        .join(', ')}
    </p>
    <p className="text-[13px] leading-5 text-white/85 line-clamp-3">{project.subtitle}</p>
    <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologias">
      {project.tags.slice(0, 4).map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-white/15 bg-[#0c0e0f] px-2.5 py-1 text-[11px]">
          {tag}
        </li>
      ))}
    </ul>
    <Link
      href={`/projetos/${project.slug}`}
      className="flex min-h-9 items-center gap-2 text-[13px] underline underline-offset-4 hover:text-primary">
      Página do projeto
      <ArrowRightIcon className="size-4" />
    </Link>
  </div>
);

export const Others = ({
  others,
  active,
  dropdown,
  onPick,
}: {
  others: Project[];
  active: string | null;
  // celular: abre um resumo no próprio item; desktop: só alimenta o painel grande
  dropdown?: boolean;
  onPick: (slug: string) => void;
}) => (
  <div className="flex flex-1 flex-col">
    <h3 className="mb-3 text-lg font-bold leading-7 text-secondary">Outros projetos</h3>
    <ul className="flex flex-1 flex-col gap-2">
      {others.map((p) => {
        const current = active === p.slug;
        return (
          <li
            key={p.slug}
            className={`relative rounded-2xl border bg-white/5 text-white transition-colors ${dropdown ? '' : 'flex flex-1 flex-col'} ${
              current && dropdown ? 'border-primary' : 'border-white/5 hover:border-primary/50'
            }`}>
            {current && !dropdown && (
              <motion.span
                aria-hidden
                layoutId="other-mark"
                transition={{ type: 'spring', bounce: 0.25, duration: 0.45 }}
                className="pointer-events-none absolute -inset-px rounded-2xl border-2 border-primary"
              />
            )}
            <button
              type="button"
              aria-expanded={dropdown ? current : undefined}
              aria-pressed={dropdown ? undefined : current}
              onClick={() => onPick(p.slug)}
              className={`flex w-full items-center ${dropdown ? 'h-[50px]' : 'min-h-[50px] flex-1'} gap-[18px] px-4 text-left`}>
              <Icon project={p} className="size-[34px] rounded-[9px]" />
              <span className="truncate text-sm">{p.title}</span>
              {dropdown && (
                <ChevronDownIcon
                  className={`ml-auto size-4 shrink-0 transition-transform ${current ? 'rotate-180' : ''}`}
                />
              )}
            </button>
            {/* sempre no HTML (SEO); fechado não recebe foco */}
            {dropdown && (
              <motion.div
                className="overflow-hidden"
                inert={!current}
                initial={false}
                animate={{ height: current ? 'auto' : 0, opacity: current ? 1 : 0 }}
                transition={{ duration: 0.3 }}>
                <Summary project={p} />
              </motion.div>
            )}
          </li>
        );
      })}
    </ul>
  </div>
);
