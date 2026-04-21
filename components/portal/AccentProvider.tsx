'use client';

import { useEffect } from 'react';

export default function AccentProvider({
  color,
  children,
}: {
  color: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const el = document.querySelector('.vexel-portal') as HTMLElement | null;
    if (el) {
      el.style.setProperty('--portal-accent', color);
    }
    return () => {
      if (el) el.style.removeProperty('--portal-accent');
    };
  }, [color]);
  return <>{children}</>;
}
