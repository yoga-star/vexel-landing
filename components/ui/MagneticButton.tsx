'use client';

import { useRef, useState, ReactNode, MouseEvent } from 'react';
import Link from 'next/link';
import clsx from 'clsx';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  strength?: number;
  ariaLabel?: string;
}

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className,
  strength = 0.25,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setPos({ x: x * strength, y: y * strength });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  const variants = {
    primary:
      'bg-brand-orange text-brand-white hover:bg-brand-orange-hover border border-brand-orange',
    outline:
      'bg-transparent text-brand-ink border border-brand-ink hover:bg-brand-ink hover:text-brand-white',
    ghost: 'bg-transparent text-brand-ink hover:text-brand-orange border border-transparent',
    white: 'bg-brand-white text-brand-orange hover:bg-brand-ink hover:text-brand-white border border-brand-white',
  };

  const sizes = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-7 py-3.5 text-base',
    lg: 'px-9 py-5 text-lg',
  };

  const base = clsx(
    'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-colors duration-500 ease-out-expo relative overflow-hidden whitespace-nowrap',
    variants[variant],
    sizes[size],
    className
  );

  const inner = (
    <span
      className="inline-flex items-center gap-2 transition-transform duration-500 ease-out-expo"
      style={{ transform: `translate(${pos.x * 0.6}px, ${pos.y * 0.6}px)` }}
    >
      {children}
    </span>
  );

  const wrapperStyle = {
    transform: `translate(${pos.x}px, ${pos.y}px)`,
    transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
  };

  if (href) {
    return (
      <Link
        href={href}
        ref={ref as React.RefObject<HTMLAnchorElement>}
        className={base}
        style={wrapperStyle}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor="hover"
        aria-label={ariaLabel}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      className={base}
      style={wrapperStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="hover"
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}
