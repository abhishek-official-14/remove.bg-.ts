'use client'

import { useState } from 'react'
import { HexColorPicker } from 'react-colorful'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/helpers'

interface ColorPickerProps {
  color: string
  onChange: (color: string) => void
  className?: string
}

export function ColorPicker({ color, onChange, className }: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-12 rounded-lg border-2 border-gray-200 dark:border-dark-100 flex items-center gap-3 px-3"
      >
        <div className="w-8 h-8 rounded-lg shadow-inner" style={{ backgroundColor: color }} />
        <span className="text-sm font-mono">{color}</span>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 z-50"
          >
            <div className="bg-white dark:bg-dark-100 rounded-xl shadow-xl p-4">
              <HexColorPicker color={color} onChange={onChange} />
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={color}
                  onChange={(e) => onChange(e.target.value)}
                  className="flex-1 px-3 py-2 text-sm border rounded-lg dark:bg-dark-200 dark:border-dark-100"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2 text-sm bg-primary-500 text-white rounded-lg"
                >
                  Done
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}