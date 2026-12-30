import React from 'react';
import { Metadata, Viewport } from 'next';
import { space_grotesk, inter } from './fonts';
import getSetting from '@/services/github/getSetting';

import './globals.css';
import Footer from '@/components/common/Footer';

async function getPageData(): Promise<any> {
  const c = await getSetting('foln-cms-md', 'pages/settings.yaml');
  return c;
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = (await getPageData())?.content;
  return {
    metadataBase: new URL('https://www.foln.dev'),
    keywords: settings?.keywords,
    twitter: { card: 'summary_large_image' },
    title: settings?.title ?? 'francisco ossian',
    description: settings?.description,
    applicationName: settings?.applicationName,
    authors: settings?.authors,
    creator: 'Francisco Ossian',
    publisher: 'Francisco Ossian',
    openGraph: {
      type: settings?.OG?.type ?? 'website',
      url: settings?.OG?.url ?? 'https://www.foln.dev/',
      title: settings?.OG?.title ?? 'Francisco Ossian',
      description: settings?.OG?.description ?? '',
      siteName: settings?.OG?.siteName ?? 'FOLN.dev',
      locale: 'pt_BR',
      images: ['/me-draw.png'],
    },
  };
}

export const viewport: Viewport = { themeColor: '#111618', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${space_grotesk.variable} ${inter.className}`}>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        {children}
        <Footer
          card={{
            image: '/me-draw.png',
            title: 'Francisco Ossian',
            text: 'Desenvolvendo ideias e criando soluções ',
          }}
          browse={['Blog', 'Work', 'Home']}
          services={[
            'Desenvolvimento Front-end',
            'Desenvolvimento Mobile',
            'Automação de Processos',
            'Desenvolvimento de APIs',
            'Consultoria e Auditoria de Código',
            'Desenvolvimento de Ferramentas e Utilitários',
            'Criação de Blogs e Conteúdo Técnico',
          ]}
          contact={[
            { src: '/github-icon.svg', href: 'https://github.com/FranciscoOssian' },
            { src: '/linkedin-icon.svg', href: 'https://www.linkedin.com/in/francisco-ossian/' },
            { src: '/email-icon.svg', href: 'mailto:francisco.ossian.ln@gmail.com' },
            {
              src: '/wpp-icon.svg',
              href: 'https://api.whatsapp.com/send/?phone=558596190031&text&type=phone_number&app_absent=0',
            },
          ]}
        />
      </body>
    </html>
  );
}
