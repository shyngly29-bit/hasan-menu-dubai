import { Minus, Plus } from 'lucide-react'
import { cn } from '../lib/utils'

interface Props {
  value: number
  onChange: (v: number) => void
  min?: number
  size?: 'sm' | 'md'
  className?: string
  label?: string
}

export default function QtyStepper({ value, onChange, min = 0, size = 'sm', className, label }: Props) {
  const s = size === 'sm' ? 'size-9' : 'size-11'
  return (
    <div className={cn('flex items-center rounded-full bg-raised p-1 text-white', className)} aria-label={label}>
      <button
        type="button"
        aria-label="−"
        onClick={(e) => { e.stopPropagation(); onChange(Math.max(min, value - 1)) }}
        disabled={value <= min}
        className={cn(s, 'grid place-items-center rounded-full transition active:scale-90 hover:bg-white/10 disabled:opacity-40')}
      >
        <Minus className="size-4" strokeWidth={3} />
      </button>
      <span className={cn('min-w-7 text-center font-extrabold tabular-nums', size === 'md' && 'min-w-8 text-lg')} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label="+"
        onClick={(e) => { e.stopPropagation(); onChange(Math.min(99, value + 1)) }}
        className={cn(s, 'grid place-items-center rounded-full bg-brand text-night transition active:scale-90 hover:bg-brand-dark')}
      >
        <Plus className="size-4" strokeWidth={3} />
      </button>
    </div>
  )
}
