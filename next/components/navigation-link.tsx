'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export function NavigationLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  const current = pathname.replace(/\/$/, '') === href.replace(/\/$/, '');
  return <Link href={href} aria-current={current ? 'page' : undefined}>{children}</Link>;
}
