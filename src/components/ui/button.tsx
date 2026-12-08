import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

// Кнопка в стиле shadcn/ui (cva + tailwind-merge)
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition-[transform,background-color,box-shadow] active:scale-[0.96] disabled:pointer-events-none disabled:opacity-50 select-none',
  {
    variants: {
      variant: {
        brand: 'bg-brand text-night shadow-[0_10px_24px_-10px_rgb(196_166_106/0.8)] hover:bg-brand-dark',
        gold: 'bg-gold text-night hover:brightness-95',
        dark: 'bg-raised text-white hover:bg-card',
        ghost: 'bg-transparent hover:bg-white/5',
        glass: 'bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/20',
        outline: 'bg-card text-ink ring-1 ring-white/10 hover:bg-cream',
      },
      size: {
        sm: 'h-9 px-3.5 text-sm',
        md: 'h-11 px-5 text-[15px]',
        lg: 'h-14 px-6 text-base',
        icon: 'h-11 w-11',
        iconSm: 'h-9 w-9',
      },
    },
    defaultVariants: { variant: 'brand', size: 'md' },
  },
)

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, type = 'button', ...props }, ref) => (
  <button ref={ref} type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
))
Button.displayName = 'Button'
