'use client';

import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { useContactForm } from '@/hooks/use-contact-form';
import { CONTACT_TOPICS } from '@/constants/contact';
import { ArrowRight } from 'lucide-react';
import { Select } from '@/components/ui';
export function ContactForm() {
  const { status, pending, topic, setTopic, submit } = useContactForm();
  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="Your full name"
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@company.com"
          />
        </label>
      </div>
      <div className="form-field">
        <label htmlFor="contact-topic">What’s on your mind?</label>
        <Select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={setTopic}
          options={CONTACT_TOPICS}
        />
      </div>
      <label>
        Your message
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          placeholder="Tell us a little about how we can help…"
        />
      </label>
      <div className="honeypot" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="checkbox-label">
        <input type="checkbox" name="consent" required />{' '}
        <span>
          I acknowledge the <Link href={ROUTES.PRIVACY}>Privacy Policy</Link>{' '}
          and agree to provide these details for responding to my enquiry.
        </span>
      </label>
      <button className="button primary" type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Send message'}
        <ArrowRight size={16} />
      </button>
      {status && (
        <p role="status" className="form-status">
          {status}
        </p>
      )}
    </form>
  );
}
