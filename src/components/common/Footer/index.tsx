import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import { InternalLayout } from '../InternalLayout';
import { labelFor } from './labels';

interface Item {
  src?: string;
  onClick?: () => void;
  href?: string;
}

interface UlComponentProps {
  items: (string | Item)[];
  className: string;
}

// rotas dos itens de texto do rodapé (links reais ajudam o rastreio)
const ROUTES: Record<string, string> = { Blog: '/blog', Work: '/projetos', Home: '/' };

const UlComponent: React.FC<UlComponentProps> = ({ items, className }) => (
  <ul
    className={`max-xl:w-[173px] ${
      typeof items?.[0] === 'string' ? 'w-[216px]' : '!flex-row !flex-wrap !gap-0 -ml-1.5'
    } ${className} isolate`}>
    {items.map((item, i) => (
      <li
        className={`${typeof items?.[0] === 'string' ? 'max-xl:w-[155px] w-[198px]' : ''} `}
        key={i}>
        {typeof item === 'string' ? (
          ROUTES[item] ? (
            <Link href={ROUTES[item]} className="flex min-h-7 items-center hover:underline [@media(pointer:coarse)]:min-h-11">
              {item}
            </Link>
          ) : (
            item
          )
        ) : item.href ? (
          <Link href={item.href} className="flex size-11 items-center justify-center max-internal-phone:size-9">
            <span className="relative block size-8">
              <Image
                src={item.src ?? ''}
                alt={labelFor(item.href)}
                style={{ objectFit: 'cover' }}
                fill
              />
            </span>
          </Link>
        ) : (
          <button onClick={item.onClick}>{item.src || 'Button'}</button>
        )}
      </li>
    ))}
  </ul>
);

const Footer = ({
  card,
  browse,
  services,
  contact,
}: {
  card: { image: string; title: string; text: string };
  browse: string[];
  services: string[];
  contact: { src: string; onClick?: () => void; href?: string }[];
}) => {
  const sections = [
    { title: 'Serviços', items: services },
    { title: 'Navegar', items: browse },
    { title: 'Contato', items: contact },
  ];

  return (
    <footer className="w-full flex justify-center items-center text-black">
      <div className="bg-white min-w-[100%] rounded-t-2xl pt-11">
        <InternalLayout className="flex flex-wrap justify-between items-start pb-3 max-xl:gap-5">
          <div
            id="card"
            className="h-fit max-xl:w-[173px] w-[216px] max-internal-phone:w-[45%] gap-3 flex flex-col bg-[#EDEDED] rounded-2xl px-2 py-4 shadow-[-2px_7px_47.4px_-3px_rgba(0,0,0,0.25)]">
            <div id="image" className="flex justify-center items-center">
              <div className="max-phone:hidden overflow-hidden w-[198px] max-md:h-20 h-[155px] bg-black rounded-3xl flex justify-center items-center">
                <div className="relative size-44 max-md:size-20">
                  <Image
                    src="/me-draw.png"
                    alt=""
                    style={{ objectFit: 'cover' }}
                    fill
                  />
                </div>
              </div>
            </div>
            <p className="font-bold">{card.title}</p>
            <p>{card.text}</p>
          </div>
          {sections.map((section) => (
            <div className="max-internal-phone:w-[45%]" key={section.title}>
              <div className="font-bold">{section.title}</div>
              <UlComponent className="mt-2 flex flex-col gap-1" items={section.items} />
            </div>
          ))}
        </InternalLayout>
      </div>
    </footer>
  );
};

export default Footer;
