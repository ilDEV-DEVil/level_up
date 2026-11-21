import React from 'react';
import styles from './Badge.module.scss';

interface BadgeProps {
  label: string;
  type?: 'tbd' | 'working-title' | 'info';
  className?: string;
}

export default function Badge({
  label,
  type = 'info',
  className = '',
}: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[type]} ${className}`}>
      {label}
    </span>
  );
}
