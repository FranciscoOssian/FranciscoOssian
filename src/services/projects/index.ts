import getPage from '@/services/github/getPage';
import yamlToJSON from '@/services/yaml';

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  category?: string;
  context?: string;
  involvement?: string;
  tags: string[];
  image?: string;
  icon?: string;
  // Campos opcionais do CMS (ver doc/cms-projects.md)
  featured?: boolean;
  year?: string | number;
  status?: string;
  links?: { repo?: string; demo?: string };
  highlights?: string[];
  gallery?: string[];
};

export const slugify = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// Grafias diferentes da mesma tecnologia viram um único filtro
const ALIASES: Record<string, string> = {
  'react.js': 'React',
  'react native': 'React Native',
  tailwind: 'Tailwind CSS',
  'tailwind css': 'Tailwind CSS',
  firebase: 'Firebase',
  '.net 10': '.NET',
  'github graphql': 'GitHub API',
  'github api': 'GitHub API',
};

const normalizeTag = (tag: string) => ALIASES[tag.toLowerCase()] ?? tag;

export default async function getProjects(): Promise<Project[]> {
  const page = await getPage('foln-cms-md', 'pages/index');
  const settings = await yamlToJSON(page.yaml[0].object.text);

  return (settings.projects ?? []).map((project: any) => ({
    ...project,
    slug: project.slug ?? slugify(project.title),
    tags: Array.from(new Set<string>((project.tags ?? []).map(normalizeTag))),
  }));
}
