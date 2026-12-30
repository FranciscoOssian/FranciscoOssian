import type { ReactNode } from 'react';

export const SectionSlide = ({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) => (
  <div id={id} className={className ?? 'w-full'}>
    {children}
  </div>
);
