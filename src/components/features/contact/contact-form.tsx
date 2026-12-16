'use client';

import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { useContactForm } from '@/hooks/use-contact-form';
import { CONTACT_MESSAGE_MAX_LENGTH, CONTACT_TOPICS } from '@/constants/contact';
import { ArrowRight, CircleCheck, LoaderCircle } from 'lucide-react';
import { Select } from '@/components/ui';

export function ContactForm() {
  const {
    status,
    errors,
    pending,
    showToast,
    topic,
    setTopic,
    messageLength,
    revalidate,
    submit,
  } = useContactForm();

  return (
    <form
      className="contact-form"
      noValidate
      onChange={revalidate}
      onSubmit={submit}
    >
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="Your full name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          <p id="contact-name-error" className="form-error">
            {errors.name}
          </p>
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@company.com"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
          />
          <p id="contact-email-error" className="form-error">
            {errors.email}
          </p>
        </div>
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
      <div className="form-field">
        <label htmlFor="contact-message">Your message</label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={CONTACT_MESSAGE_MAX_LENGTH}
          placeholder="Tell us a little about how we can help…"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message
              ? 'contact-message-error contact-message-count'
              : 'contact-message-count'
          }
        />
        <div className="contact-message-details">
          <p id="contact-message-error" className="form-error">
            {errors.message}
          </p>
          <p id="contact-message-count" className="contact-message-count">
            {messageLength}/{CONTACT_MESSAGE_MAX_LENGTH}
          </p>
        </div>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-field">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={
              errors.consent ? 'contact-consent-error' : undefined
            }
          />
          <span>
            I acknowledge the <Link href={ROUTES.PRIVACY}>Privacy Policy</Link>{' '}
            and agree to provide these details for responding to my enquiry.
          </span>
        </label>
        <p id="contact-consent-error" className="form-error">
          {errors.consent}
        </p>
      </div>
      <div>
        <button
          className="button primary contact-submit"
          type="submit"
          disabled={pending}
          aria-label={pending ? 'Sending message' : undefined}
          aria-busy={pending}
        >
          <span>Send message</span>
          <ArrowRight size={16} aria-hidden="true" />
          {pending && (
            <LoaderCircle
              size={20}
              className="contact-spinner"
              aria-hidden="true"
            />
          )}
        </button>
        <div role="alert">
          {status && !status.ok && (
            <p className="form-status-error">{status.message}</p>
          )}
        </div>
      </div>
      <div className="contact-toast-region" role="status">
        {showToast && status?.ok && (
          <div className="contact-toast">
            <CircleCheck size={20} aria-hidden="true" />
            <span>{status.message}</span>
          </div>
        )}
      </div>
    </form>
  );
}
