import React from 'react'
import { cn } from '../../lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'accent' | 'secondary' | 'outline'
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full',
        variant === 'primary' && 'bg-primary-light text-primary',
        variant === 'accent' && 'bg-accent/10 text-accent',
        variant === 'secondary' && 'bg-surface-alt text-muted',
        variant === 'outline' && 'border border-border text-foreground',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
)

Badge.displayName = 'Badge'