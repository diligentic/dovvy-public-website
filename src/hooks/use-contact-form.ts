'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { CONTACT_EMAIL_PATTERN, CONTACT_TOPICS } from '@/constants/contact';
import { submitContact } from '@/services/contact-service';

function validateContact(data: Record<string, FormDataEntryValue>) {
  const name = String(data.name ?? '').trim();
  const email = String(data.email ?? '');
  const message = String(data.message ?? '').trim();

  return {
    name: name ? '' : 'Enter your name.',
    email: CONTACT_EMAIL_PATTERN.test(email)
      ? ''
      : 'Enter a valid email address.',
    message:
      message.length >= 10 ? '' : 'Enter a message of at least 10 characters.',
    consent: data.consent === 'on' ? '' : 'Acknowledge the Privacy Policy.',
  };
}

type FieldErrors = Partial<ReturnType<typeof validateContact>>;

export function useContactForm() {
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(
    null,
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [topic, setTopic] = useState('Support');
  const [messageLength, setMessageLength] = useState(0);
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get('topic');
    if (value && CONTACT_TOPICS.includes(value)) setTopic(value);
  }, []);

  useEffect(() => {
    if (!showToast) return;
    const timeout = window.setTimeout(() => setShowToast(false), 5000);
    return () => window.clearTimeout(timeout);
  }, [showToast]);

  function revalidate(event: FormEvent<HTMLFormElement>) {
    const { target, currentTarget } = event;
    if (
      !(
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement
      )
    )
      return;

    if (target.name === 'message') setMessageLength(target.value.length);

    const field = target.name as keyof FieldErrors;
    const data = Object.fromEntries(new FormData(currentTarget));
    const nextError = validateContact(data)[field];
    if (typeof nextError !== 'string') return;

    setErrors((current) =>
      (current[field] ?? '') === nextError
        ? current
        : { ...current, [field]: nextError },
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const nextErrors = validateContact(data);
    const firstInvalid = Object.entries(nextErrors).find(([, error]) => error);
    setErrors(nextErrors);
    setStatus(null);
    setShowToast(false);

    if (firstInvalid) {
      const field = form.elements.namedItem(firstInvalid[0]);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    setPending(true);
    try {
      const result = await submitContact(data);
      setStatus(result);
      if (result.ok) {
        form.reset();
        setMessageLength(0);
        setErrors({});
        setShowToast(true);
      }
    } catch {
      setStatus({
        ok: false,
        message:
          'Your message could not be sent. Check your connection and try again.',
      });
    } finally {
      setPending(false);
    }
  }
  return {
    status,
    errors,
    pending,
    showToast,
    topic,
    setTopic,
    messageLength,
    revalidate,
    submit,
  };
}
