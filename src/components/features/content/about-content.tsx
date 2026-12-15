import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
export function AboutContent() {
  return (
    <div className="prose">
      <p className="about-story">
        A promising conversation. A business card in your pocket. An intention
        to follow up that gets buried under everything else.
      </p>
      <h2>We’re building for that moment.</h2>
      <p>
        Dovvy connects the steps that usually get separated: capture the card,
        review the details, remember the conversation, and start a personal
        follow-up. A scanned name is useful. A thoughtful next step is what
        moves the relationship forward.
      </p>
      <h2>Start small. Stay personal.</h2>
      <p>
        Our Canadian launch focuses on independent professionals and
        owner-operated businesses—consultants, agency owners, realtors, mortgage
        brokers, and local B2B service providers who handle their own
        relationships and follow-up.
      </p>
      <h2>Built around your judgment.</h2>
      <p>
        You review the information. You add the context. You decide whether and
        when to send. Dovvy helps you get started while keeping those decisions
        with you.
      </p>
      <h2>Dovvy at a glance</h2>
      <ul>
        <li>
          What it is: a business card scanner with follow-up email drafts.
        </li>
        <li>
          Who it is for: independent professionals and owner-operated businesses
          in Canada.
        </li>
        <li>
          Plans: Free (10 lifetime scans) and Pro (C$14.99 per month plus
          applicable taxes, 100 scans each month).
        </li>
        <li>
          What it does not do: send email for you, access your Gmail inbox, or
          keep your card photos after review.
        </li>
      </ul>
      <h2>Get in touch</h2>
      <p>
        Use the <Link href={ROUTES.CONTACT}>Contact page</Link> for product,
        business, and privacy enquiries.
      </p>
      <p>Dovvy is operated by Diligentic Infotech Canada Inc.</p>
    </div>
  );
}
