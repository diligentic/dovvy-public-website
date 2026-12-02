import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { ContactForm } from '@/components/features/contact';
export function ContactContent() {
  return (
    <div className="contact-grid">
      <div>
        <h2>A good place to start.</h2>
        <p>
          Choose a topic so your enquiry has the right context. Please don’t
          include passwords, payment-card details, or business-card images.
        </p>
        <div className="notice">
          You can also email us at{' '}
          <a href="mailto:support@dovvy.ca">support@dovvy.ca</a>.
        </div>
        <Link href={ROUTES.YOUR_DATA} className="text-link">
          How we approach your data →
        </Link>
      </div>
      <ContactForm />
    </div>
  );
}
