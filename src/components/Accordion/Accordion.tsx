import React, { useState } from 'react';
import styles from './Accordion.module.scss';

interface AccordionItemProps {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItemProps[];
  className?: string;
}

export default function Accordion({ items, className = '' }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className={`${styles.accordion} ${className}`}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          {...item}
          isOpen={openId === item.id}
          onToggle={() => toggleItem(item.id)}
        />
      ))}
    </div>
  );
}

interface AccordionItemInternalProps extends AccordionItemProps {
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({
  id,
  title,
  content,
  isOpen,
  onToggle,
}: AccordionItemInternalProps) {
  return (
    <div className={styles.item}>
      <button
        className={`nes-btn ${isOpen ? 'is-primary' : ''} ${styles.trigger}`}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`content-${id}`}
        type="button"
      >
        <span className={styles.title}>{title}</span>
        <span
          className={`${styles.icon} ${isOpen ? styles.open : ''}`}
          aria-hidden="true"
        >
          ▼
        </span>
      </button>

      <div
        id={`content-${id}`}
        className={`${styles.content} ${isOpen ? styles.visible : ''}`}
        role="region"
        aria-labelledby={`trigger-${id}`}
      >
        <div className={`nes-container is-rounded ${styles.inner}`}>
          {content}
        </div>
      </div>
    </div>
  );
}
