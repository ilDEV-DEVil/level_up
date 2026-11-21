import styles from './Badge.module.scss';

interface BadgeProps {
  label: string;
  type?: 'tbd' | 'workingtitle' | 'info';
  className?: string;
}

const NES_MODIFIER_BY_TYPE: Record<string, string> = {
  tbd: 'is-primary',
  workingtitle: 'is-dark',
  info: 'is-dark',
};

export default function Badge({
  label,
  type = 'info',
  className = '',
}: BadgeProps) {
  return (
    <span className={`nes-badge ${styles.badge} ${className}`}>
      <span className={NES_MODIFIER_BY_TYPE[type]}>{label}</span>
    </span>
  );
}
