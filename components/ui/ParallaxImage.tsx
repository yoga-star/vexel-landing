'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import clsx from 'clsx';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  strength?: number;
  priority?: boolean;
  sizes?: string;
}

export default function ParallaxImage({
  src,
  alt,
  className,
  containerClassName,
  strength = 15,
  priority = false,
  sizes = '100vw',
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [`${strength}%`, `-${strength}%`]);

  return (
    <div
      ref={ref}
      className={clsx('relative overflow-hidden', containerClassName)}
    >
      <motion.div
        className="absolute inset-0"
        style={{ y, scale: 1.2 }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={clsx('object-cover', className)}
        />
      </motion.div>
    </div>
  );
}
