'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { FiUpload, FiClipboard, FiImage } from 'react-icons/fi'
import { Button } from '@/components/ui/Button'
import { useClipboard } from '@/hooks/useClipboard'
import { cn } from '@/utils/helpers'

interface ImageUploaderProps {
  onUpload: (files: File[]) => void
  maxFiles?: number
  multiple?: boolean
  className?: string
}

export function ImageUploader({ onUpload, maxFiles = 1, multiple = false, className }: ImageUploaderProps) {
  const [isDragActive, setIsDragActive] = useState(false)
  const { pasteFromClipboard } = useClipboard()

  const onDrop = useCallback((files: File[]) => {
    onUpload(files.slice(0, maxFiles))
  }, [maxFiles, onUpload])

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    maxFiles,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
    multiple,
  })

  const handlePaste = async () => {
    const image = await pasteFromClipboard()
    if (image) {
      onUpload([image])
    }
  }

  return (
    <div className={cn('space-y-4', className)}>
      <div
        {...getRootProps()}
        className={cn(
          'border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200',
          isDragActive && 'border-primary-500 bg-primary-500/10',
          'hover:border-primary-500 hover:bg-primary-500/5'
        )}
      >
        <input {...getInputProps()} />
        <FiUpload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <p className="text-lg font-medium mb-2">Drop images here or click to upload</p>
        <p className="text-sm text-gray-500">Supports PNG, JPG, WEBP (Max 10MB)</p>
      </div>
      
      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={handlePaste}
          icon={<FiClipboard />}
          className="flex-1"
        >
          Paste from Clipboard
        </Button>
        <Button
          variant="outline"
          onClick={() => document.getElementById('file-input')?.click()}
          icon={<FiImage />}
          className="flex-1"
        >
          Browse Files
        </Button>
      </div>
    </div>
  )
}