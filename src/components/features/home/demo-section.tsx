import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { Eyebrow, Reveal } from '@/components/ui';
import { InteractiveDemo } from '@/components/features/demo';
export function DemoSection() {
  return (
    <section
      className="section demo-section"
      id="demo"
      aria-labelledby="demo-title"
    >
      <div className="container">
        <Reveal className="section-heading centered demo-heading">
          <Eyebrow>LESS EXPLAINING. MORE SHOWING.</Eyebrow>
          <h2 id="demo-title">One card. A world of possibility.</h2>
          <p>
            See how a sample business card becomes a contact, a little context,
            and a thoughtful draft.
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
