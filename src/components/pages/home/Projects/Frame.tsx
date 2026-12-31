'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

// Mesma linha do "Olá", espelhada. Ao entrar na tela ela é desenhada uma vez
// (desce pela direita e corre para a esquerda) e a pílula "assenta" em cima.
const Frame = ({ children }: { children: ReactNode }) => {
  const reduced = useReducedMotion();
  return (
    <motion.section
      aria-labelledby="projetos"
      initial="off"
      whileInView="on"
      viewport={{ once: true, amount: 0.2 }}
      className="relative pb-14 pr-[2.6875rem] max-internal-phone:mt-4 max-internal-phone:pr-3 max-internal-phone:pt-5">
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl border border-l-0 border-t-0 border-primary max-internal-phone:border-t"
        variants={{
          off: { clipPath: reduced ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 90%)' },
          on: {
            clipPath: reduced
              ? 'inset(0% 0% 0% 0%)'
              : ['inset(0% 0% 100% 90%)', 'inset(0% 0% 0% 90%)', 'inset(0% 0% 0% 0%)'],
            transition: { duration: 1.4, ease: 'easeInOut', times: [0, 0.45, 1] },
          },
        }}
      />
      {children}
      <motion.div
        className="absolute -bottom-8 left-12 max-internal-phone:-bottom-7 max-internal-phone:left-0 max-internal-phone:right-8"
        variants={{
          off: { scale: 0.85 },
          on: { scale: 1, transition: { type: 'spring', bounce: 0.5, delay: 1.2 } },
        }}>
        <Link
          href="/projetos"
          className="group flex h-16 w-80 max-internal-phone:h-14 max-internal-phone:w-full items-center justify-center gap-3 rounded-full border border-primary bg-tertiary font-bold text-white transition-colors hover:bg-primary hover:text-black">
          Ver todos os projetos
          <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-2" />
        </Link>
      </motion.div>
    </motion.section>
  );
};

export default Frame;
