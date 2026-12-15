'use client';

import { HOME_FAQ } from '@/constants/faq';
import type { ComponentPropsWithoutRef } from 'react';
import { useId, useState } from 'react';
type FAQProps = ComponentPropsWithoutRef<'div'> & {
  items?: string[][];
};
export function FAQ({
  items = HOME_FAQ,
  className = 'faq-list',
  ...rest
}: FAQProps) {
  const groupId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className={className} {...rest}>
      {items.map(([question, answer], index) => (
        <div className="faq-item" data-open={openIndex === index} key={question}>
          <button
            className="faq-trigger"
            type="button"
            aria-expanded={openIndex === index}
            aria-controls={`${groupId}-${index}`}
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <span className="faq-number">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="faq-question">{question}</span>
            <span className="faq-plus" aria-hidden="true" />
          </button>
          <div
            className="faq-answer"
            id={`${groupId}-${index}`}
            aria-hidden={openIndex !== index}
          >
            <div><p>{answer}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
