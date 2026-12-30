import AboveMin from '@/components/common/AboveMin';
import MdToHTML from '@/components/common/MdToHtml';
import PageFrame from '@/components/common/PageFrame';
import getPage from '@/services/github/getPage';
import yamlToJSON from '@/services/yaml';
import { Metadata } from 'next';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { yaml } = await getPage('foln-cms-md', `pages/blog/${id}`);
  if (!yaml)
    return {
      title: 'Francisco Ossian - Blog',
      authors: [{ name: 'Francisco Ossian', url: 'https://foln.dev' }],
      openGraph: {
        url: `https://www.foln.dev/blog/`,
      },
    };

  const settings = await yamlToJSON(yaml[0].object.text);

  return {
    title: settings?.title,
    description: settings?.description,
    alternates: { canonical: `/blog/${id}` },
    authors: settings?.authors ?? [{ name: 'Francisco Ossian', url: 'https://foln.dev' }],
    openGraph: {
      url: settings?.OG?.url ?? `https://www.foln.dev/blog/${id}`,
      type: 'article',
      siteName: 'FOLN.dev',
      locale: 'pt_BR',
      images: ['/me-draw.png'],
      title: settings?.OG?.title ?? settings?.title,
      description: settings?.OG?.description ?? settings?.description,
    },
  };
}

export default async function Post({ params }: Props) {
  const { id } = await params;
  const { yaml, markdonw, lastCommit } = await getPage('foln-cms-md', `pages/blog/${id}`);
  const settings = await yamlToJSON(yaml[0].object.text);
  const updatedAt: string = lastCommit.target.history.edges[0].node.committedDate;
  return (
    <>
      <AboveMin title={settings?.title} />
      <main id="conteudo">
        <PageFrame>
          <article className="mx-auto my-8 w-full max-w-[75ch]">
            <p className="mb-6 text-sm text-gray-400">
              Atualizado em{' '}
              <time dateTime={updatedAt}>
                {new Date(updatedAt).toLocaleDateString('pt-BR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                  timeZone: 'America/Fortaleza',
                })}
              </time>
            </p>
            <MdToHTML text={markdonw[0].object.text} />
          </article>
        </PageFrame>
      </main>
    </>
  );
}
