import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import {
  ArrowRight,
  ScanLine,
  Mail,
  PencilLine,
  MessageCircle,
} from 'lucide-react';
import { Eyebrow, Reveal } from '@/components/ui';
export function WorkflowSection() {
  return (
    <section className="section workflow-section" id="how-it-works">
      <div className="container">
        <Reveal className="section-heading centered">
          <Eyebrow>A LITTLE LESS FRICTION. A LOT MORE FOLLOW-THROUGH.</Eyebrow>
          <h2>
            From “nice to meet you”
            <br />
            to “let’s talk again.”
          </h2>
          <p>Four simple steps. One connection worth continuing.</p>
        </Reveal>
        <div className="workflow-grid">
          {[
            {
              icon: ScanLine,
              title: 'Scan the card.',
              text: 'One card or a stack of up to 10. Capture a photo or upload your images.',
              tag: 'GOODBYE, MANUAL ENTRY',
            },
            {
              icon: PencilLine,
              title: 'Make it right.',
              text: 'Review the extracted details. Correct anything before you save.',
              tag: 'YOU’RE IN CONTROL',
            },
            {
              icon: MessageCircle,
              title: 'Keep the context.',
              text: 'Add a note about where you met and what made the conversation matter.',
              tag: 'THE DETAILS THAT COUNT',
            },
            {
              icon: Mail,
              title: 'Pick up the thread.',
              text: 'Get a personal follow-up draft. Open it in your email and send when you’re ready.',
              tag: 'A MORE PERSONAL HELLO',
            },
          ].map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.08}
              className="workflow-step"
            >
              <div className="step-top">
                <span className="step-icon">
                  <item.icon size={25} />
                </span>
                <span className="step-number">0{index + 1}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="step-tag">{item.tag}</span>
            </Reveal>
          ))}
        </div>
        <Link href={ROUTES.HOW_IT_WORKS} className="text-link">
          Explore the full workflow
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
