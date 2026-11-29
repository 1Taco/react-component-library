import styles from './Button.module.css';

interface ButtonProps {
  label: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  type?: 'button' | 'submit';
  className?: string;
  size?: 'small' | 'medium' | 'large';
  variant?: 'primary' | 'secondary' | 'subtle';
  loading?: boolean;
  icon?: React.ReactNode;
}

export function Button(props: ButtonProps) {
    return (
        <button 
            onClick={props.onClick}
            aria-label={props.label}
            aria-busy={props.loading}
            disabled={props.disabled || props.loading}
            type={props.type ?? 'button'}
            className={[styles.button, styles[props.size ?? 'large'], styles[props.variant ?? 'primary'], props.className].filter(Boolean).join(' ')}
        >
            <span className={styles.content}>
                {props.label} {props.icon}
            </span>
            <span className={styles.loader} aria-hidden="true" />
        </button>
    );
}