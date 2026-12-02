import { HOME_FAQ } from '@/constants/faq';
import type { ComponentPropsWithoutRef } from 'react';
type FAQProps = ComponentPropsWithoutRef<'div'> & {
  items?: string[][];
};
export function FAQ({
  items = HOME_FAQ,
  className = 'faq-list',
  ...rest
}: FAQProps) {
  return (
    <div className={className} {...rest}>
      {items.map(([question, answer], index) => (
        <details key={question}>
          <summary>
            <span className="faq-number">
              {String(index + 1).padStart(2, '0')}
            </span>
            {question}
            <span className="faq-plus">+</span>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
