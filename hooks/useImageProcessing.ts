'use client'

import { useState, useCallback } from 'react'
import { useWebWorker } from './useWebWorker'

interface ProcessingOptions {
  removeBackground: boolean
  compress: boolean
  quality: number
}

export function useImageProcessing() {
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const { runWorker } = useWebWorker()

  const processImage = useCallback(async (file: File, options: ProcessingOptions) => {
    setIsProcessing(true)
    setProgress(0)

    try {
      // Read image
      const reader = new FileReader()
      const imageData = await new Promise<string>((resolve) => {
        reader.onload = () => resolve(reader.result as string)
        reader.readAsDataURL(file)
      })

      setProgress(30)

      // Process in worker
      const result = await runWorker('/workers/image-processor.worker.ts', {
        imageData,
        options,
      })

      setProgress(100)
      setIsProcessing(false)
      return result
    } catch (error) {
      setIsProcessing(false)
      throw error
    }
  }, [runWorker])

  return {
    processImage,
    isProcessing,
    progress,
  }
}