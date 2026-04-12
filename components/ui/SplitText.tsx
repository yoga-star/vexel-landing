'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';
import clsx from 'clsx';

interface SplitTextProps {
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
}

export default function SplitText({
  children,
  className,
  as: Tag = 'h2',
  delay = 0,
  stagger = 0.08,
  duration = 0.9,
  once = true,
}: SplitTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once, margin: '-15% 0px' });
  const words = children.split(' ');

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const word = {
    hidden: { y: '115%' },
    visible: {
      y: '0%',
      transition: {
        duration,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  // Wrap the outer tag dynamically
  const MotionTag = motion[Tag as keyof typeof motion] as any;

  return (
    <MotionTag
      ref={ref}
      className={clsx('inline-block', className)}
      variants={container}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: '0.08em' }}
        >
          <motion.span className="inline-block will-change-transform" variants={word}>
            {w}
            {i < words.length - 1 && '\u00A0'}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
