import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { BrandImage } from './brand-image';
export function Logo() {
  return (
    <Link href={ROUTES.HOME} aria-label="Dovvy home" className="logo">
      <BrandImage priority />
    </Link>
  );
}
