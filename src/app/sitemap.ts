import { MetadataRoute } from 'next';

import listPages from '../services/github/listPages';
import getProjects from '../services/projects';

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const posts: string[] = await listPages('foln-cms-md', 'blog');
  const projects = await getProjects();
  return [
    {
      url: 'https://www.foln.dev/',
    },
    {
      url: 'https://www.foln.dev/blog',
    },
    { url: 'https://www.foln.dev/projetos' },
    ...projects.map(({ slug }) => ({
      url: `https://www.foln.dev/projetos/${slug}`,
    })),
    ...posts.map((name: string) => ({
      url: `https://www.foln.dev/blog/${name}`,
    })),
  ];
};

export default sitemap;
