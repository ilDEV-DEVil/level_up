import { TYPEFORM_URL } from '../../content/nav';
import styles from './CtaButton.module.scss';

interface CtaButtonProps {
  label?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
}

const NES_CLASS_BY_VARIANT: Record<string, string> = {
  primary: 'nes-btn is-primary',
  secondary: 'nes-btn',
  ghost: '',
};

export default function CtaButton({
  label = 'Crea la tua avventura',
  variant = 'primary',
  className = '',
}: CtaButtonProps) {
  return (
    <a
      href={TYPEFORM_URL}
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
