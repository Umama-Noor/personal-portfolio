import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary/20 text-primary hover:bg-primary/30',
        secondary:
          'border-transparent bg-white/10 text-gray-300 hover:bg-white/20',
        destructive:
          'border-transparent bg-red-500/20 text-red-400',
        outline:
          'text-gray-300 border-white/20 hover:border-white/40 bg-white/5',
        glow:
          'border-primary/30 bg-primary/10 text-primary shadow-sm shadow-primary/20 hover:bg-primary/20 hover:shadow-primary/30',
        gradient:
          'border-transparent bg-gradient-to-r from-primary/20 via-accent-purple/20 to-accent-pink/20 text-white',
        success:
          'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
