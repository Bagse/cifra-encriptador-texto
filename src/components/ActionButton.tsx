import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  icon?: ReactNode;
}

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-[background-color,border-color,color,transform,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:cursor-not-allowed disabled:opacity-50 active:translate-y-px';

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-on-primary shadow-[0_10px_24px_-14px_var(--primary)] hover:bg-primary-hover',
  secondary:
    'border border-border bg-surface-2 text-ink hover:border-primary/40 hover:text-primary',
  ghost: 'text-muted hover:bg-surface-2 hover:text-ink',
  danger: 'text-danger hover:bg-danger/10',
};

export function ActionButton({
  variant = 'primary',
  icon,
  className = '',
  children,
  type = 'button',
  ...props
}: ActionButtonProps) {
  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} {...props}>
      {icon}
      {children}
    </button>
  );
}
