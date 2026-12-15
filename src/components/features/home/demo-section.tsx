import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { Eyebrow, Reveal } from '@/components/ui';
import { InteractiveDemo } from '@/components/features/demo';
export function DemoSection() {
  return (
    <section className="section demo-section" id="demo">
      <div className="container">
        <Reveal className="section-heading demo-heading">
          <div>
            <Eyebrow>LESS EXPLAINING. MORE SHOWING.</Eyebrow>
            <h2>
              One card.
              <br />A world of possibility.
            </h2>
          </div>
          <p>
            See how a sample business card becomes
            <br />a contact, a little context, and a thoughtful draft.
          </p>
        </Reveal>
        <Reveal>
          <InteractiveDemo />
          <Link href={ROUTES.HOW_IT_WORKS} className="text-link">
            Explore the full workflow
            <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
