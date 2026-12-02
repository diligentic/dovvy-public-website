import Image from 'next/image';
import type { ComponentPropsWithoutRef } from 'react';
type BrandImageProps = Omit<
  ComponentPropsWithoutRef<typeof Image>,
  'src' | 'alt' | 'width' | 'height' | 'sizes'
>;
export function BrandImage({
  className = '',
  priority = false,
  ...rest
}: BrandImageProps) {
  return (
    <Image
      src="/branding/dovvy-logo-28f7b248ec.png"
      alt="Dovvy"
      width={1600}
      height={616}
      className={`brand-image ${className}`}
      priority={priority}
      sizes="(max-width: 640px) 120px, 150px"
      {...rest}
    />
  );
}
