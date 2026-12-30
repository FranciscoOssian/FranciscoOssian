import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { notFound } from 'next/navigation';

import AboveMin from '@/components/common/AboveMin';
import MdToHTML from '@/components/common/MdToHtml';
import PageFrame from '@/components/common/PageFrame';
import ProjectCard from '@/components/pages/projects/ProjectCard';
import getPage from '@/services/github/getPage';
import getProjects from '@/services/projects';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getProjects()).find((p) => p.slug === slug);
  if (!project) return { title: 'Francisco Ossian - Projetos' };

  const title = `${project.title} - Francisco Ossian`;
  return {
    title,
    description: project.subtitle,
    keywords: project.tags,
    alternates: { canonical: `/projetos/${project.slug}` },
    openGraph: {
      type: 'article',
      siteName: 'FOLN.dev',
      locale: 'pt_BR',
      title,
      description: project.subtitle,
      url: `https://www.foln.dev/projetos/${project.slug}`,
      images: [project.image ?? '/me-draw.png'],
    },
  };
}

const panel = 'rounded-3xl border-2 border-white/15 p-6';
const heading = 'text-2xl font-bold text-secondary uppercase';

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  // Texto longo opcional: pages/projects/<slug>/content.md no CMS
  const { markdonw } = await getPage('foln-cms-md', `pages/projects/${project.slug}`);
  const content = markdonw?.[0]?.object?.text;

  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  // até 3 projetos com mais tecnologias em comum
  const shared = (tags: string[]) => tags.filter((t) => project.tags.includes(t)).length;
  const related = projects
    .filter((p) => p.slug !== project.slug && shared(p.tags) > 0)
    .sort((a, b) => shared(b.tags) - shared(a.tags))
    .slice(0, 3);

  const facts = [
    ['Categoria', project.category],
    ['Participação', project.involvement],
    ['Contexto', project.context],
    ['Ano', project.year],
    ['Status', project.status],
  ].filter(([, value]) => value);

  return (
    <main id="conteudo">
      {/* dados estruturados para buscadores */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: project.title,
            description: project.subtitle,
            keywords: project.tags.join(', '),
            image: project.image,
            url: `https://www.foln.dev/projetos/${project.slug}`,
            author: { '@type': 'Person', name: 'Francisco Ossian', url: 'https://www.foln.dev' },
          }).replace(/</g, '\\u003c'),
        }}
      />
      <AboveMin title={project.title} />
      <PageFrame>
        <article className="text-white flex flex-col gap-10 my-8">
          <Link
            href="/projetos"
            className="flex min-h-11 w-fit items-center gap-2 text-secondary hover:text-primary">
            <ArrowLeftIcon className="size-4" />
            Todos os projetos
          </Link>

          <header className="flex items-center gap-5 max-internal-phone:flex-col max-internal-phone:items-start">
            {project.icon && (
              <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-white/25">
                <Image fill src={project.icon} alt="" className="object-cover" />
              </div>
            )}
            <p className="max-w-[65ch] text-xl leading-relaxed text-pretty">{project.subtitle}</p>
          </header>

          {project.image && (
            <div className="relative w-full aspect-[2/1] overflow-hidden rounded-3xl bg-white/5">
              <Image
                fill
                priority
                src={project.image}
                alt={`Capa do projeto ${project.title}`}
                className="object-cover"
              />
            </div>
          )}

          <dl className="flex flex-wrap gap-x-12 gap-y-4 border-y border-white/15 py-5">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-gray-400">{label}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            ))}
          </dl>

          {(project.links?.repo || project.links?.demo) && (
            <div className="flex flex-wrap gap-3">
              {project.links.demo && (
                <a href={project.links.demo} className="base-button font-bold px-8 py-2">
                  Ver funcionando
                </a>
              )}
              {project.links.repo && (
                <a href={project.links.repo} className="base-button-active font-bold px-8 py-2">
                  Ver código
                </a>
              )}
            </div>
          )}

          {!!project.tags.length && (
            <section className="flex flex-col gap-4">
              <h2 className={heading}>Tecnologias</h2>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <Link
                      href={`/projetos?tag=${encodeURIComponent(tag)}`}
                      className="flex min-h-9 items-center rounded-xl bg-black px-3 text-sm font-medium hover:bg-primary hover:text-black transition-colors">
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {!!project.highlights?.length && (
            <section className="flex flex-col gap-4">
              <h2 className={heading}>Destaques</h2>
              <ul className="grid grid-cols-2 max-internal-phone:grid-cols-1 gap-3">
                {project.highlights.map((item) => (
                  <li key={item} className={panel}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {content && <MdToHTML text={content} />}

          {!!project.gallery?.length && (
            <section className="flex flex-col gap-4">
              <h2 className={heading}>Galeria</h2>
              <div className="grid grid-cols-2 max-internal-phone:grid-cols-1 gap-3">
                {project.gallery.map((src, i) => (
                  <a
                    key={src}
                    href={src}
                    className="relative aspect-video overflow-hidden rounded-2xl bg-white/5">
                    <Image
                      fill
                      src={src}
                      alt={`${project.title}, imagem ${i + 1}`}
                      className="object-cover"
                    />
                  </a>
                ))}
              </div>
            </section>
          )}

          {!!related.length && (
            <section className="flex flex-col gap-4">
              <h2 className={heading}>Relacionados</h2>
              <ul className="grid grid-cols-3 max-internal-desktop:grid-cols-2 max-internal-phone:grid-cols-1 gap-3">
                {related.map((p) => (
                  <li key={p.slug}>
                    <ProjectCard project={p} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav className="flex justify-between gap-3 max-internal-phone:flex-col">
            <Link href={`/projetos/${previous.slug}`} className={`${panel} flex items-center gap-2 hover:border-primary`}>
              <ArrowLeftIcon aria-label="Anterior:" className="size-4" />
              {previous.title}
            </Link>
            <Link href={`/projetos/${next.slug}`} className={`${panel} flex items-center gap-2 hover:border-primary`}>
              {next.title}
              <ArrowRightIcon aria-label="(próximo)" className="size-4" />
            </Link>
          </nav>
        </article>
      </PageFrame>
    </main>
  );
}
