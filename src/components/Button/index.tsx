import { type ButtonHTMLAttributes, type ReactNode } from 'react';

type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'link';
type ButtonSize = 'sm' | 'md' | 'lg';
type ButtonColor = 'default' | 'primary' | 'success' | 'warning' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  color?: ButtonColor;
  isLoading?: boolean;
  isDisabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children?: ReactNode;
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm gap-1.5',
  md: 'h-10 px-4 text-base gap-2',
  lg: 'h-12 px-6 text-lg gap-2.5',
};

const colorStyles: Record<ButtonColor, Record<ButtonVariant, string>> = {
  default: {
    solid: 'bg-gray-600 text-white hover:bg-gray-700 active:bg-gray-800',
    outline: 'border-gray-300 text-gray-700 hover:bg-gray-50 active:bg-gray-100',
    ghost: 'text-gray-700 hover:bg-gray-100 active:bg-gray-200',
    link: 'text-gray-700 hover:text-gray-900',
  },
  primary: {
    solid: 'bg-blue-500 text-white hover:bg-blue-600 active:bg-blue-700',
    outline: 'border-blue-500 text-blue-500 hover:bg-blue-50 active:bg-blue-100',
    ghost: 'text-blue-500 hover:bg-blue-50 active:bg-blue-100',
    link: 'text-blue-500 hover:text-blue-700',
  },
  success: {
    solid: 'bg-green-500 text-white hover:bg-green-600 active:bg-green-700',
    outline: 'border-green-500 text-green-500 hover:bg-green-50 active:bg-green-100',
    ghost: 'text-green-500 hover:bg-green-50 active:bg-green-100',
    link: 'text-green-500 hover:text-green-700',
  },
  warning: {
    solid: 'bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700',
    outline: 'border-orange-500 text-orange-500 hover:bg-orange-50 active:bg-orange-100',
    ghost: 'text-orange-500 hover:bg-orange-50 active:bg-orange-100',
    link: 'text-orange-500 hover:text-orange-700',
  },
  danger: {
    solid: 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700',
    outline: 'border-red-500 text-red-500 hover:bg-red-50 active:bg-red-100',
    ghost: 'text-red-500 hover:bg-red-50 active:bg-red-100',
    link: 'text-red-500 hover:text-red-700',
  },
};

function Spinner({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`animate-spin ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

export function Button({
  variant = 'solid',
  size = 'md',
  color = 'primary',
  isLoading = false,
  isDisabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const isInteractive = !isDisabled && !isLoading;

  const baseStyles = [
    'inline-flex items-center justify-center',
    'font-medium rounded-lg',
    'transition-colors duration-200',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500',
    variant === 'outline' && 'border-2 bg-transparent',
    variant === 'ghost' && 'bg-transparent',
    variant === 'link' && 'bg-transparent underline-offset-4 hover:underline',
  ]
    .filter(Boolean)
    .join(' ');

  const stateStyles = isInteractive ? colorStyles[color][variant] : 'opacity-50 cursor-not-allowed';

  const widthStyle = fullWidth ? 'w-full' : '';

  const combinedClassName = [baseStyles, sizeStyles[size], stateStyles, widthStyle, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={combinedClassName}
      disabled={isDisabled || isLoading}
      aria-disabled={isDisabled || isLoading}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading && <Spinner />}
      {!isLoading && leftIcon && <span className="shrink-0">{leftIcon}</span>}
      {children && <span>{children}</span>}
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
}

export type { ButtonProps, ButtonVariant, ButtonSize, ButtonColor };
export default Button;
