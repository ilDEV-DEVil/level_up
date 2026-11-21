import { getWhatsAppUrl } from '../../content/nav';
import styles from './WhatsAppButton.module.scss';

interface WhatsAppButtonProps {
  label?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  message?: string;
  className?: string;
}

export default function WhatsAppButton({
  label = 'Contattaci su WhatsApp',
  variant = 'primary',
  message,
  className = '',
}: WhatsAppButtonProps) {
  const url = getWhatsAppUrl(message);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.button} ${styles[variant]} ${className}`}
      aria-label={label}
    >
      {label}
    </a>
  );
}
