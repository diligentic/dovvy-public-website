import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FAQ } from '@/components/common';
import { Eyebrow, Reveal } from '@/components/ui';
export function FaqSection() {
  return (
    <section className="section faq-section">
      <div className="container faq-grid">
        <div>
          <Reveal>
            <Eyebrow>A LITTLE MORE CLARITY</Eyebrow>
            <h2>
              Good questions.
              <br />
              Straight answers.
            </h2>
            <p>Still have something on your mind?</p>
          </Reveal>
          <Link href={ROUTES.CONTACT} className="text-link">
            Let’s talk
            <ArrowRight size={16} />
          </Link>
        </div>
        <div>
          <FAQ />
        </div>
      </div>
    </section>
  );
}
