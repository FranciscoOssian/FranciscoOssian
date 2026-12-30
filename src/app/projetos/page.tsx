import { Metadata } from 'next';

import AboveMin from '@/components/common/AboveMin';
import PageFrame from '@/components/common/PageFrame';
import ProjectGrid from '@/components/pages/projects/ProjectGrid';
import getProjects from '@/services/projects';

export const metadata: Metadata = {
  title: 'Projetos - Francisco Ossian',
  description: 'Todos os projetos de Francisco Ossian',
  alternates: { canonical: '/projetos' },
  openGraph: {
    type: 'website',
    url: '/projetos',
    siteName: 'FOLN.dev',
    locale: 'pt_BR',
    title: 'Projetos - Francisco Ossian',
    description: 'Todos os projetos de Francisco Ossian',
    images: ['/me-draw.png'],
  },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main id="conteudo">
      <AboveMin title="Projetos" />
      <PageFrame>
        <div className="my-6">
          <ProjectGrid list={projects} />
        </div>
      </PageFrame>
    </main>
  );
}
