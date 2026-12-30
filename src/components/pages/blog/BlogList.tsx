'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Chips, SearchField, countValues, matches } from '@/components/common/FilterBar';

export type PostSummary = {
  slug: string;
  title: string;
  description?: string;
  tags: string[];
  updatedAt?: string;
  minutes: number;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'America/Fortaleza',
  });

const PostCard = ({ post, featured }: { post: PostSummary; featured: boolean }) => (
  <Link
    href={`/blog/${post.slug}`}
    className="group h-full flex flex-col gap-3 rounded-xl rounded-tr-none border-2 border-white/20 hover:border-primary transition-colors p-5 text-white">
    <p className="flex flex-wrap gap-x-4 text-xs text-secondary">
      {post.updatedAt && (
        <time dateTime={post.updatedAt}>Atualizado em {formatDate(post.updatedAt)}</time>
      )}
      <span>{post.minutes} min de leitura</span>
    </p>
    <h2
      className={`font-bold text-balance group-hover:text-primary transition-colors ${
        featured ? 'text-3xl max-internal-phone:text-xl' : 'text-lg leading-6'
      }`}>
      {post.title}
    </h2>
    <p className="max-w-[65ch] text-sm leading-6 text-gray-400 text-pretty">{post.description}</p>
    <ul className="mt-auto pt-2 flex flex-wrap gap-2">
      {post.tags.slice(0, featured ? 8 : 3).map((tag) => (
        <li key={tag} className="rounded-xl bg-black px-2 py-1 text-xs font-medium">
          {tag}
        </li>
      ))}
    </ul>
  </Link>
);

const BlogList = ({ posts }: { posts: PostSummary[] }) => {
  const [tag, setTag] = useState('');
  const [query, setQuery] = useState('');
  const filtered = posts.filter(
    (p) =>
      (!tag || p.tags.includes(tag)) && matches(query, [p.title, p.description, ...p.tags])
  );

  return (
    <div className="flex flex-col gap-6 my-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchField value={query} onChange={setQuery} placeholder="Buscar postagem" />
        <p role="status" className="text-sm text-gray-400">
          {filtered.length} {filtered.length === 1 ? 'postagem' : 'postagens'}
        </p>
      </div>
      <MotionConfig reducedMotion="user">
        <Chips
          label="Filtrar por assunto"
          options={countValues(posts.map((p) => p.tags))}
          selected={tag}
          onSelect={setTag}
        />
      </MotionConfig>
      {!filtered.length && <p className="text-white text-center py-10">Nada encontrado.</p>}
      <ul className="grid grid-cols-3 max-internal-desktop:grid-cols-2 max-internal-phone:grid-cols-1 gap-4">
        {filtered.map((post, i) => (
          <li key={post.slug} className={i === 0 ? 'col-span-full' : ''}>
            <PostCard post={post} featured={i === 0} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlogList;
