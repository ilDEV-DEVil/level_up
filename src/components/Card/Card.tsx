import React from 'react';
import styles from './Card.module.scss';

interface CardProps {
  title: string;
  description?: string;
  content?: React.ReactNode;
  footer?: React.ReactNode;
  variant?: 'default' | 'featured';
  className?: string;
  children?: React.ReactNode;
}

export default function Card({
  title,
  description,
  content,
  footer,
  variant = 'default',
  className = '',
  children,
}: CardProps) {
  return (
    <div className={`${styles.card} ${styles[variant]} ${className}`}>
      <div className={styles.header}>
        <h3>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
      </div>

      {content && <div className={styles.content}>{content}</div>}

      {children && <div className={styles.body}>{children}</div>}

      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
}
