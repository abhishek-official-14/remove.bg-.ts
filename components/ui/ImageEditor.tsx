'use client'

import { useState, useRef, useEffect } from 'react'
import ReactCrop, { Crop, PixelCrop } from 'react-image-crop'
import 'react-image-crop/dist/ReactCrop.css'
import { motion } from 'framer-motion'
import { Button } from './Button'
import { Slider } from './Slider'
import { FiCrop, FiRotateCw, FiFlipHorizontal, FiZoomIn, FiZoomOut } from 'react-icons/fi'
import { cn } from '@/utils/helpers'

interface ImageEditorProps {
  imageUrl: string
  onSave: (editedImageUrl: string) => void
  onCancel: () => void
  className?: string
}

export function ImageEditor({ imageUrl, onSave, onCancel, className }: ImageEditorProps) {
  const [crop, setCrop] = useState<Crop>()
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>()
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [flipX, setFlipX] = useState(false)
  const [flipY, setFlipY] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360)
  }

  const handleFlipX = () => {
    setFlipX(!flipX)
  }

  const handleFlipY = () => {
    setFlipY(!flipY)
  }

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.1, 3))
  }

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.1, 0.5))
  }

  const applyEdits = async () => {
    if (!imgRef.current || !canvasRef.current) return

    const image = imgRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas dimensions
    let width = image.width
    let height = image.height

    if (completedCrop) {
      width = completedCrop.width
      height = completedCrop.height
    }

    canvas.width = width
    canvas.height = height

    // Apply transformations
    ctx.save()
    ctx.translate(canvas.width / 2, canvas.height / 2)
    ctx.rotate((rotation * Math.PI) / 180)
    ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1)
    
    if (completedCrop) {
      ctx.drawImage(
        image,
        completedCrop.x,
        completedCrop.y,
        completedCrop.width,
        completedCrop.height,
        -width / 2,
        -height / 2,
        width,
        height
      )
    } else {
      ctx.drawImage(image, -width / 2, -height / 2, width, height)
    }
    
    ctx.restore()

    // Get edited image
    const editedImageUrl = canvas.toDataURL('image/png')
    onSave(editedImageUrl)
  }

  return (
    <div className={cn('space-y-4', className)}>
      <div className="relative overflow-auto rounded-lg bg-gray-100 dark:bg-dark-100 p-4">
        <div
          style={{
            transform: `scale(${zoom})`,
            transition: 'transform 0.2s',
          }}
        >
          <ReactCrop
            crop={crop}
            onChange={setCrop}
            onComplete={setCompletedCrop}
            aspect={undefined}
          >
            <img
              ref={imgRef}
              src={imageUrl}
              alt="Edit"
              style={{
                transform: `rotate(${rotation}deg) scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
                transition: 'transform 0.2s',
              }}
              className="max-w-full h-auto"
            />
          </ReactCrop>
        </div>
      </div>

      <canvas ref={canvasRef} style={{ display: 'none' }} />

      <div className="space-y-4">
        <div className="flex justify-center gap-2">
          <Button variant="outline" size="sm" onClick={handleRotate} icon={<FiRotateCw />}>
            Rotate
          </Button>
          <Button variant="outline" size="sm" onClick={handleFlipX} icon={<FiFlipHorizontal />}>
            Flip H
          </Button>
          <Button variant="outline" size="sm" onClick={handleFlipY} icon={<FiFlipHorizontal className="rotate-90" />}>
            Flip V
          </Button>
          <Button variant="outline" size="sm" onClick={handleZoomIn} icon={<FiZoomIn />}>
            Zoom In
          </Button>
          <Button variant="outline" size="sm" onClick={handleZoomOut} icon={<FiZoomOut />}>
            Zoom Out
          </Button>
        </div>

        <div className="flex gap-3">
          <Button onClick={applyEdits} className="flex-1">
            Apply Changes
          </Button>
          <Button variant="outline" onClick={onCancel} className="flex-1">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  )
}
Missing SEO Components