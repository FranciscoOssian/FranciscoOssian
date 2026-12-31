'use client';

import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import type { Project } from '@/services/projects';
import { Art, Card, Info, Others, Row } from './parts';

const FEATURED = 3;
const OTHERS = 5;

const Projects = ({ list }: { list: Project[] }) => {
  // sem "featured" no CMS, os três primeiros da lista viram destaque
  const marked = list.filter((p) => p.featured);
  const featured = (marked.length ? marked : list).slice(0, FEATURED);
  const others = list.filter((p) => !featured.includes(p)).slice(0, OTHERS);

  const shown = [...featured, ...others];
  // slug: o que o painel grande mostra; mobile: o acordeão aberto no celular
  const [slug, setSlug] = useState(featured[0]?.slug);
  const [mobile, setMobile] = useState(featured[0]?.slug);
  const [open, setOpen] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const selected = shown.find((p) => p.slug === slug) ?? shown[0];
  if (!selected) return null;

  const pick = (next: string) => {
    setSlug(next);
    if (featured.some((p) => p.slug === next)) setMobile(next);
    setOpen(null);
  };
  const toggle = (next: string) => {
    setSlug(next);
    setOpen(open === next ? null : next);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full">
        {/* desktop e tablet */}
        <div className="mt-8 w-full max-internal-phone:hidden">
          <div className="grid grid-cols-3 gap-[18px]">
            {featured.map((p, i) => (
              <Card
                key={p.slug}
                project={p}
                position={i}
                selected={p === selected}
                sparks={p.slug === (hover ?? selected.slug)}
                onSelect={() => pick(p.slug)}
                onHover={(hovering) => setHover(hovering ? p.slug : null)}
              />
            ))}
          </div>

          <div className="mt-10 flex items-start gap-6 max-internal-desktop:items-stretch max-internal-desktop:flex-col max-internal-desktop:gap-8">
            <div className="relative min-h-[387px] min-w-0 flex-1">
              {/* todos ficam no HTML (SEO); só o selecionado aparece */}
              {shown.map((p, i) => {
                const active = p === selected;
                // destaques: o ícone vem do card (esquerda, meio, direita); outros: da lista
                const from = i < featured.length ? { x: (i - 1) * 180, y: -120 } : { x: 220, y: 0 };
                const enter = (order: number) => ({
                  initial: false,
                  animate: active ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
                  transition: active
                    ? { duration: 0.4, delay: 0.08 + order * 0.08 }
                    : { duration: 0 },
                });
                return (
                  <div key={p.slug} className={`h-full min-h-[387px] ${active ? 'flex' : 'hidden'}`}>
                    <Art project={p} active={active} from={from} className="w-[46%] shrink-0" />
                    <div className="flex min-w-0 flex-1 flex-col justify-center py-6 pl-3 pr-2">
                      <motion.h3
                        {...enter(0)}
                        className="text-[28px] font-bold leading-8 text-white">
                        {p.title}
                      </motion.h3>
                      <motion.p
                        {...enter(1)}
                        className="mt-5 text-base leading-[26px] text-white/90 line-clamp-3">
                        {p.subtitle}
                      </motion.p>
                      <motion.div {...enter(2)} className="mt-6 flex flex-col gap-7">
                        <Info project={p} active={active} />
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="flex w-[272px] shrink-0 flex-col self-stretch border-l border-white/15 pl-6 max-internal-desktop:w-full max-internal-desktop:border-l-0 max-internal-desktop:border-t max-internal-desktop:pl-0 max-internal-desktop:pt-6">
              <Others others={others} active={selected.slug} onPick={pick} />
            </aside>
          </div>
        </div>

        {/* celular: o esqueleto de acordeão, com o visual da referência */}
        <div className="w-full internal-phone:hidden">
          <ul className="flex flex-col gap-4">
            {featured.map((p) => (
              <li key={p.slug}>
                <Row project={p} selected={p.slug === mobile} onSelect={() => pick(p.slug)} />
                <AnimatePresence initial={false}>
                  {p.slug === mobile && (
                    <motion.div
                      className="overflow-hidden"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}>
                      <div className="flex flex-col gap-4 px-1 pb-2 pt-4">
                        <p className="text-sm leading-6 text-white/90">{p.subtitle}</p>
                        <Info project={p} active />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Others others={others} active={open} onPick={toggle} dropdown />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};

export default Projects;
