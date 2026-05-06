'use client'

import { motion } from 'framer-motion'
import { cn } from '@/utils/helpers'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
      className={cn(
        'bg-white dark:bg-dark-100 rounded-xl shadow-lg overflow-hidden',
        hover && 'transition-all duration-300 hover:shadow-xl',
        className
      )}
    >
      {children}
    </motion.div>
  )
}