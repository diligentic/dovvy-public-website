import { ROUTES } from '@/constants/routes';

/** Keep non-2xx messages available to the existing form error UI. */
export async function submitContact(data: Record<string, FormDataEntryValue>) {
  const response = await fetch(ROUTES.CONTACT_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  const result: {
    message: string;
  } = await response.json();
  return {
    ok: response.ok,
    message: result.message,
  };
}
