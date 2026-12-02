'use client';

import { useEffect, useState } from 'react';
import { APP_ROUTES } from '@/constants/routes';
const ATTRIBUTION_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
];
const ATTRIBUTION_VALUE = /^[a-zA-Z0-9_.~-]{1,120}$/;
export function useSignupHref(tier: 'free' | 'monthly') {
  const [href, setHref] = useState(`${APP_ROUTES.SIGNUP}?plan=${tier}`);
  useEffect(() => {
    const target = new URL(`${APP_ROUTES.SIGNUP}?plan=${tier}`);
    const query = new URLSearchParams(window.location.search);
    ATTRIBUTION_KEYS.forEach((key) => {
      const value = query.get(key);
      if (value && ATTRIBUTION_VALUE.test(value))
        target.searchParams.set(key, value);
    });
    setHref(target.toString());
  }, [tier]);
  return href;
}
