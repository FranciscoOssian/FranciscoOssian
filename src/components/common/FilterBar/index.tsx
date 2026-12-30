'use client';

import { useId, useState } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { LayoutGroup, motion } from 'motion/react';

// Linguagens primeiro, mesmo que só um item use
const PRIORITY = ['C#', 'Python', 'TypeScript'];
const VISIBLE = 6;

export const countValues = (lists: string[][]) => {
  const count = new Map<string, number>();
  lists.forEach((list) => list.forEach((v) => count.set(v, (count.get(v) ?? 0) + 1)));
  const rank = (v: string) => (PRIORITY.includes(v) ? PRIORITY.indexOf(v) : PRIORITY.length);

  return Array.from(count).sort(
    ([a, na], [b, nb]) => rank(a) - rank(b) || nb - na || a.localeCompare(b)
  );
};

export const matches = (query: string, fields: (string | undefined)[]) =>
  fields.join(' ').toLowerCase().includes(query.trim().toLowerCase());

export const Chips = ({
  options,
  selected,
  onSelect,
  label,
  allLabel = 'Todos',
}: {
  options: [string, number][];
  selected: string;
  onSelect: (value: string) => void;
  label: string;
  allLabel?: string;
}) => {
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const shown = options.filter(([v], i) => expanded || i < VISIBLE || v === selected);
  const hidden = options.length - shown.length;

  const chip = (value: string, text: string, total?: number) => {
    const active = selected === value;
    return (
      <button
        type="button"
        key={value || 'todos'}
        aria-pressed={active}
        onClick={() => onSelect(active ? '' : value)}
        className={`relative shrink-0 whitespace-nowrap min-h-11 internal-phone:min-h-8 rounded-full border px-3 text-sm font-medium transition-colors ${
          active ? 'border-primary text-black' : 'border-white/15 text-white hover:border-primary'
        }`}>
        {/* a pílula desliza até a opção escolhida */}
        {active && (
          <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-primary" />
        )}
        <span className="relative">
          {text} {total !== undefined && <span className="opacity-60">{total}</span>}
        </span>
      </button>
    );
  };

  return (
    <LayoutGroup id={id}>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2 items-center max-internal-phone:flex-nowrap max-internal-phone:overflow-x-auto max-internal-phone:pb-1">
        {chip('', allLabel)}
        {shown.map(([v, total]) => chip(v, v, total))}
        {(hidden > 0 || expanded) && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
            className="shrink-0 whitespace-nowrap min-h-11 internal-phone:min-h-8 px-2 text-sm text-secondary underline underline-offset-4">
            {expanded ? 'menos' : `mais ${hidden}`}
          </button>
        )}
      </div>
    </LayoutGroup>
  );
};

export const SearchField = ({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) => (
  <label className="flex items-center gap-2 rounded-full border border-white/15 focus-within:border-primary px-4 min-h-11 w-80 max-internal-phone:w-full">
    <MagnifyingGlassIcon className="size-4 text-gray-400" />
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
      className="w-full bg-transparent outline-none text-white placeholder:text-gray-500"
    />
  </label>
);
