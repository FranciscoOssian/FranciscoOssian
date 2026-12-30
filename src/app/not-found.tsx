import Link from 'next/link';
import AboveMin from '@/components/common/AboveMin';
import PageFrame from '@/components/common/PageFrame';

export default function NotFound() {
  return (
    <main id="conteudo">
      <AboveMin title="Página não encontrada" />
      <PageFrame>
        <div className="my-12 flex flex-col items-start gap-6 text-white">
          <p>Esse endereço não existe ou mudou.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="base-button flex min-h-11 items-center px-6 font-bold">
              Ir para o início
            </Link>
            <Link
              href="/projetos"
              className="base-button-active flex min-h-11 items-center px-6 font-bold">
              Ver projetos
            </Link>
          </div>
        </div>
      </PageFrame>
    </main>
  );
}
