import type { ButtonSize, ButtonVariant } from './Button';

export const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-chilli-500 text-white hover:bg-chilli-600 active:bg-chilli-700 shadow-[0_10px_28px_-6px_rgba(139,37,28,0.28)] border border-chilli-500',
  secondary:
    'bg-turmeric-400 text-earth-950 hover:bg-turmeric-500 active:bg-turmeric-600 shadow-warm-xs border border-turmeric-400 font-semibold',
  outline:
    'bg-transparent text-earth-900 border border-earth-900/25 hover:border-chilli-500 hover:text-chilli-600 hover:bg-chilli-50/50',
  ghost:
    'bg-transparent text-earth-900 hover:bg-earth-900/5 active:bg-earth-900/10 border border-transparent',
  dark:
    'bg-earth-900 text-cream-200 hover:bg-earth-950 border border-earth-900 shadow-warm-sm',
  curry:
    'bg-curry-500 text-white hover:bg-curry-600 active:bg-curry-700 border border-curry-500 shadow-warm-xs',
};

export const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs gap-1.5 rounded-full',
  md: 'h-11 px-5 text-sm gap-2 rounded-full',
  lg: 'h-12 px-7 text-base gap-2.5 rounded-full',
  icon: 'h-10 w-10 rounded-full p-0 justify-center',
};
