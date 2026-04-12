'use client';

import { ReactNode } from 'react';
import clsx from 'clsx';

interface MarqueeProps {
  children: ReactNode;
  duration?: number;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
}

export default function Marquee({
  children,
  duration = 30,
  className,
  reverse = false,
  pauseOnHover = false,
}: MarqueeProps) {
  return (
    <div className={clsx('relative flex overflow-hidden', className)}>
      <div
        className={clsx(
          'flex shrink-0 items-center gap-12 will-change-transform',
          pauseOnHover && 'hover:[animation-play-state:paused]'
        )}
        style={{
          animation: `marquee ${duration}s linear infinite ${reverse ? 'reverse' : 'normal'}`,
        }}
      >
        <div className="flex shrink-0 items-center gap-12">{children}</div>
        <div className="flex shrink-0 items-center gap-12" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
