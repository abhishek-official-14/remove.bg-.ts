'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Card } from '@/components/ui/Card'
import { FiUpload, FiDownload, FiX } from 'react-icons/fi'
import { useImageStore } from '@/store/imageStore'
import { useToast } from '@/contexts/ToastContext'

export function BatchProcessor() {
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const { images, removeImage, clearImages } = useImageStore()
  const { showToast } = useToast()

  const handleBatchProcess = async () => {
    setIsProcessing(true)
    setProgress(0)
    
    for (let i = 0; i < images.length; i++) {
      // Process each image
      setProgress(((i + 1) / images.length) * 100)
      await new Promise(resolve => setTimeout(resolve, 500)) // Simulate processing
    }
    
    setIsProcessing(false)
    showToast(`Successfully processed ${images.length} images!`, 'success')
  }

  const handleDownloadAll = async () => {
    showToast('Downloading all images...', 'info')
    // Implement ZIP download logic
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Batch Processor</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={clearImages} icon={<FiX />}>
            Clear All
          </Button>
          <Button onClick={handleBatchProcess} loading={isProcessing}>
            Process All ({images.length})
          </Button>
        </div>
      </div>
      
      {isProcessing && (
        <ProgressBar value={progress} label="Processing batch..." />
      )}
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((image) => (
          <Card key={image.id} className="relative group">
            <img
              src={image.thumbnailUrl}
              alt="Thumbnail"
              className="w-full h-32 object-cover"
            />
            <button
              onClick={() => removeImage(image.id)}
              className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <FiX className="w-4 h-4" />
            </button>
          </Card>
        ))}
      </div>
      
      {images.length > 0 && (
        <div className="flex justify-end">
          <Button onClick={handleDownloadAll} icon={<FiDownload />}>
            Download All as ZIP
          </Button>
        </div>
      )}
    </div>
  )
}