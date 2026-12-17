import type { ReactNode } from 'react';
import { Eyebrow, Reveal } from '@/components/ui';
import { FinalCTA } from '@/components/common';
import type { PageDetails } from '@/constants/pages';

type ContentPageProps = {
  page: PageDetails;
  children: ReactNode;
  containerClassName?: string;
  showCTA?: boolean;
};

export function ContentPage({
  page,
  children,
  containerClassName = 'narrow',
  showCTA = true,
}: ContentPageProps) {
  return (
    <main id="main">
      <section className="page-hero">
        <Reveal className="container">
          <Eyebrow>{page.eyebrow}</Eyebrow>
          <h1>{page.heading}</h1>
          <p>{page.description}</p>
        </Reveal>
      </section>
      <section className="page-content">
        <Reveal className={`container ${containerClassName}`}>
          {children}
        </Reveal>
      </section>
      {showCTA && <FinalCTA {...page.cta} />}
    </main>
  );
}
