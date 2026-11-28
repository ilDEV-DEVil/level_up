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
  const isDark = variant === 'featured';
  // "with-title" ha senso solo quando c'è altro contenuto da "incorniciare";
  // con solo un titolo (es. Occasioni) il titolo resta semplicemente centrato nel box.
  const hasBody = Boolean(description || content || children || footer);

  const nesClasses = [
    'nes-container',
    isDark ? 'is-dark' : '',
    hasBody ? 'with-title' : 'is-centered',
  ]
    .filter(Boolean)
    .join(' ');

  if (!hasBody) {
    return (
      <div className={`${nesClasses} ${styles.card} ${className}`}>
        <p className={styles.standaloneTitle}>{title}</p>
      </div>
    );
  }

  return (
    <div className={`${nesClasses} ${styles.card} ${className}`}>
      <p className="title">{title}</p>

      <div className={styles.cardBody}>
        {description && <p className={styles.description}>{description}</p>}

        {content && <div className={styles.content}>{content}</div>}

        {children && <div className={styles.body}>{children}</div>}

        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>
  );
}
