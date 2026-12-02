'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { CONTACT_TOPICS } from '@/constants/contact';
import { submitContact } from '@/services/contact-service';
export function useContactForm() {
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);
  const [topic, setTopic] = useState('Support');
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get('topic');
    if (value && CONTACT_TOPICS.includes(value)) setTopic(value);
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setPending(true);
    setStatus('');
    try {
      const { ok, message } = await submitContact(data);
      setStatus(message);
      if (ok) form.reset();
    } catch {
      setStatus(
        'Your message could not be sent. Check your connection and try again.',
      );
    } finally {
      setPending(false);
    }
  }
  return {
    status,
    pending,
    topic,
    setTopic,
    submit,
  };
}
