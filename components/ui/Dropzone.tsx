'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { FiUpload, FiImage, FiX } from 'react-icons/fi'
import { cn } from '@/utils/helpers'

interface DropzoneProps {
  onDrop: (files: File[]) => void
  maxFiles?: number
  maxSize?: number
  accept?: Record<string, string[]>
  className?: string
}

export function Dropzone({ 
  onDrop, 
  maxFiles = 10, 
  maxSize = 10 * 1024 * 1024,
  accept = {
    'image/*': ['.png', '.jpg', '.jpeg', '.webp']
  },
  className 
}: DropzoneProps) {
  const [isDragActive, setIsDragActive] = useState(false)

  const handleDrop = useCallback((files: File[]) => {
    const validFiles = files.filter(file => file.size <= maxSize)
    if (validFiles.length !== files.length) {
      // Show error for oversized files
    }
    onDrop(validFiles)
  }, [maxSize, onDrop])

  const { getRootProps, getInputProps, isDragAccept, isDragReject } = useDropzone({
    onDrop: handleDrop,
    maxFiles,
    maxSize,
    accept,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div
        {...getRootProps()}
        className={cn(
          'relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-200',
          isDragActive && 'border-primary-500 bg-primary-500/10',
          isDragAccept && 'border-green-500 bg-green-500/10',
          isDragReject && 'border-red-500 bg-red-500/10',
          'hover:border-primary-500 hover:bg-primary-500/5',
          className
        )}
      >
        <input {...getInputProps()} />
        
        <div className="flex flex-col items-center gap-4">
          <div className="p-4 rounded-full bg-gradient-to-br from-primary-500/20 to-primary-600/20">
            <FiUpload className="w-12 h-12 text-primary-500" />
          </div>
          
          <div>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              Drop images here or click to upload
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Supports PNG, JPG, WEBP (Max {maxSize / 1024 / 1024}MB)
            </p>
          </div>
          
          <div className="flex gap-2 text-xs text-gray-500 dark:text-gray-400">
            <span>✨ AI-powered removal</span>
            <span>•</span>
            <span>⚡ Fast processing</span>
            <span>•</span>
            <span>🔒 Private & secure</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}