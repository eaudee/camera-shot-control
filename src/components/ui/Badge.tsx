'use client'

interface BadgeProps {
  text: string
  variant?: 'default' | 'blue' | 'green' | 'amber' | 'rose'
}

const variantStyles: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'bg-gray-100 text-gray-700',
  blue: 'bg-blue-50 text-blue-700',
  green: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-700',
  rose: 'bg-rose-50 text-rose-700',
}

export default function Badge({ text, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded px-1.5 py-0.5 text-xs font-semibold ${variantStyles[variant]}`}
    >
      {text}
    </span>
  )
}
