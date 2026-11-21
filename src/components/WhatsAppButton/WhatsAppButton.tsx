import { getWhatsAppUrl } from '../../content/nav';
import styles from './WhatsAppButton.module.scss';

interface WhatsAppButtonProps {
  label?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  message?: string;
  className?: string;
}

const NES_CLASS_BY_VARIANT: Record<string, string> = {
  primary: 'nes-btn is-primary',
  secondary: 'nes-btn',
  ghost: '',
};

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
      className={`${styles.button} ${NES_CLASS_BY_VARIANT[variant]} ${
        variant === 'ghost' ? styles.ghost : ''
      } ${className}`}
      aria-label={label}
    >
      {label}
    </a>
  );
}
