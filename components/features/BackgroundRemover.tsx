'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useImageStore } from '@/store/imageStore'
import { useToast } from '@/contexts/ToastContext'
import { Button } from '@/components/ui/Button'
import { Dropzone } from '@/components/ui/Dropzone'
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider'
import { EffectsPanel } from './EffectsPanel'
import { processImage } from '@/lib/background-removal'
import { compressImage } from '@/lib/compression'
import { downloadFile } from '@/utils/helpers'

export function BackgroundRemover() {
  const { images, activeImage, addImage, setActiveImage, setProcessingStatus, setProcessingProgress } = useImageStore()
  const { showToast } = useToast()
  const [isProcessing, setIsProcessing] = useState(false)

  const handleImageUpload = useCallback(async (files: File[]) => {
    for (const file of files) {
      const id = Math.random().toString(36)
      const originalUrl = URL.createObjectURL(file)
      
      addImage({
        id,
        originalFile: file,
        originalUrl,
        processedUrl: '',
        thumbnailUrl: originalUrl,
        size: file.size,
        width: 0,
        height: 0,
        format: file.type.split('/')[1],
        processingTime: 0,
        creditsUsed: 1,
        timestamp: new Date(),
      })
      
      setActiveImage({
        id,
        originalFile: file,
        originalUrl,
        processedUrl: '',
        thumbnailUrl: originalUrl,
        size: file.size,
        width: 0,
        height: 0,
        format: file.type.split('/')[1],
        processingTime: 0,
        creditsUsed: 1,
        timestamp: new Date(),
      })
    }
    
    if (files.length === 1) {
      await processSingleImage(files[0])
    }
  }, [addImage, setActiveImage])

  const processSingleImage = async (file: File) => {
    setIsProcessing(true)
    setProcessingStatus(true)
    
    try {
      setProcessingProgress(10)
      
      // Compress image if needed
      const compressedFile = await compressImage(file, { quality: 0.9 })
      setProcessingProgress(30)
      
      // Remove background
      const result = await processImage(compressedFile)
      setProcessingProgress(80)
      
      // Update image in store
      const processedUrl = URL.createObjectURL(result.processedBlob)
      if (activeImage) {
        setActiveImage({
          ...activeImage,
          processedUrl,
          thumbnailUrl: processedUrl,
          width: result.width,
          height: result.height,
          processingTime: result.processingTime,
        })
      }
      
      setProcessingProgress(100)
      showToast('Background removed successfully!', 'success')
      
    } catch (error) {
      console.error('Processing failed:', error)
      showToast('Failed to remove background. Please try again.', 'error')
    } finally {
      setIsProcessing(false)
      setProcessingStatus(false)
      setProcessingProgress(0)
    }
  }

  const handleDownload = async () => {
    if (activeImage?.processedUrl) {
      await downloadFile(activeImage.processedUrl, `${activeImage.id}_no_bg.png`)
      showToast('Image downloaded successfully!', 'success')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-200 dark:to-dark-300">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
            AI Background Remover
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Remove image backgrounds instantly with our advanced AI. Perfect for e-commerce, portraits, and product photography.
          </p>
        </motion.div>

        {!activeImage ? (
          <Dropzone onDrop={handleImageUpload} />
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <BeforeAfterSlider
                beforeImage={activeImage.originalUrl}
                afterImage={activeImage.processedUrl || activeImage.originalUrl}
              />
              
              <div className="flex gap-4 mt-6 justify-center">
                <Button onClick={handleDownload} disabled={!activeImage.processedUrl}>
                  Download PNG
                </Button>
                <Button variant="outline" onClick={() => setActiveImage(null)}>
                  New Image
                </Button>
              </div>
              
              {isProcessing && (
                <div className="mt-6">
                  <div className="bg-gray-200 dark:bg-dark-100 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="bg-gradient-to-r from-primary-500 to-primary-600 h-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${useImageStore.getState().processingProgress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Processing image... {Math.round(useImageStore.getState().processingProgress)}%
                  </p>
                </div>
              )}
            </div>
            
            <div>
              <EffectsPanel />
            </div>
          </div>
        )}
        
        {images.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-4">Recent Images</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {images.slice(0, 6).map((image) => (
                <motion.div
                  key={image.id}
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer rounded-lg overflow-hidden shadow-lg"
                  onClick={() => setActiveImage(image)}
                >
                  <img
                    src={image.thumbnailUrl}
                    alt="Thumbnail"
                    className="w-full h-32 object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}