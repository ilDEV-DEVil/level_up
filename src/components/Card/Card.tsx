import React from 'react';
import styles from './Card.module.scss';

interface CardProps {
  title: string;
  description?: string;
  content?: React.ReactNode;
  footer?: React.ReactNode;
  variant?: 'default' | 'featured' | 'accent';
  image?: string;
  imageAlt?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function Card({
  title,
  description,
  content,
  footer,
  variant = 'default',
  image,
  imageAlt = '',
  className = '',
  children,
}: CardProps) {
  // "with-title" ha senso solo quando c'è altro contenuto da "incorniciare";
  // con solo un titolo (es. Occasioni senza immagine) il titolo resta centrato nel box.
  const hasBody = Boolean(description || content || children || footer || image);

  const nesClasses = [
    'nes-container',
    variant === 'featured' ? 'is-dark' : '',
    variant === 'accent' ? 'is-accent' : '',
    hasBody ? 'with-title' : 'is-centered',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={`${nesClasses} ${styles.card} ${className}`}>
      {hasBody ? (
        <p className={`title ${image ? styles.titleWithImage : ''}`}>{title}</p>
      ) : (
        <p className={styles.standaloneTitle}>{title}</p>
      )}

      {image && <img src={image} alt={imageAlt} className={styles.image} />}

      {description && (
        <p
          className={`${styles.description} ${
            variant === 'default' ? '' : styles.descriptionOnColor
          }`}
        >
          {description}
        </p>
      )}

      {content && <div className={styles.content}>{content}</div>}

      {children && <div className={styles.body}>{children}</div>}

      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
}
