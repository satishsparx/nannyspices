import { Link, type LinkProps } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { ButtonSize, ButtonVariant } from './Button';
import { sizeClasses, variantClasses } from './buttonStyles';

export function ButtonLink({
  variant = 'primary', size = 'md', leftIcon, rightIcon, className = '', children, ...props
}: LinkProps & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}) {
  return (
    <Link {...props} className={`inline-flex items-center justify-center font-medium transition-colors ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}>
      {leftIcon}{children}{rightIcon}
    </Link>
  );
}
