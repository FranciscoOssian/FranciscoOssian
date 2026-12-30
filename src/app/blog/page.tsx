import { Metadata } from 'next';
import AboveMin from '@/components/common/AboveMin';
import PageFrame from '@/components/common/PageFrame';
import BlogList, { PostSummary } from '@/components/pages/blog/BlogList';
import getPage from '@/services/github/getPage';
import listPages from '@/services/github/listPages';
import yamlToJSON from '@/services/yaml';

const WORDS_PER_MINUTE = 200;

export const metadata: Metadata = { alternates: { canonical: '/blog' } };

export default async function Blog() {
  const slugs = await listPages('foln-cms-md', 'blog');

  const posts: PostSummary[] = await Promise.all(
    slugs.map(async (slug) => {
      const page = await getPage('foln-cms-md', `pages/blog/${slug}`);
      const settings = await yamlToJSON(page.yaml[0]?.object?.text);
      const words = (page.markdonw[0]?.object?.text ?? '').split(/\s+/).length;

      return {
        slug,
        title: settings.title ?? slug,
        description: settings.description,
        tags: settings.tags ?? [],
        updatedAt: page.lastCommit?.target?.history?.edges?.[0]?.node?.committedDate,
        minutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
      };
    })
  );

  // Mais recentes primeiro (datas ISO ordenam como texto)
  posts.sort((a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''));

  return (
    <main id="conteudo">
      <AboveMin title="Blog" />
      <PageFrame>
        <BlogList posts={posts} />
      </PageFrame>
    </main>
  );
}
