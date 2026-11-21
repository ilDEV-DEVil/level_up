import React from 'react';
import styles from './PlaceholderImage.module.scss';

interface PlaceholderImageProps {
  label: string;
  aspectRatio?: 'square' | 'wide' | 'standard' | 'auto';
  tone?: 'light' | 'dark';
  className?: string;
}

export default function PlaceholderImage({
  label,
  aspectRatio = 'wide',
  tone = 'light',
  className = '',
}: PlaceholderImageProps) {
  return (
    <div
      className={`${styles.placeholder} ${styles[aspectRatio]} ${styles[tone]} ${className}`}
      role="img"
      aria-label={label}
    >
      <div className={styles.content}>
        <p className={styles.label}>{label}</p>
        <p className={styles.hint}>Placeholder — asset da definire</p>
      </div>
    </div>
  );
}
