export interface ProcessedImage {
  id: string
  originalFile: File
  originalUrl: string
  processedUrl: string
  thumbnailUrl: string
  size: number
  width: number
  height: number
  format: string
  processingTime: number
  creditsUsed: number
  timestamp: Date
  settings?: ProcessingSettings
}

export interface ProcessingSettings {
  backgroundType: 'transparent' | 'color' | 'gradient' | 'blur' | 'template'
  backgroundColor?: string
  gradientColors?: [string, string]
  blurAmount?: number
  templateId?: string
  resize?: ResizeOptions
  crop?: CropOptions
  shadow?: ShadowOptions
  outline?: OutlineOptions
  centering?: CenteringOptions
}

export interface ResizeOptions {
  width: number
  height: number
  maintainAspectRatio: boolean
  preset?: 'social' | 'profile' | 'banner' | 'custom'
}

export interface CropOptions {
  x: number
  y: number
  width: number
  height: number
  autoCrop: boolean
}

export interface ShadowOptions {
  enabled: boolean
  blur: number
  offsetX: number
  offsetY: number
  color: string
  opacity: number
}

export interface OutlineOptions {
  enabled: boolean
  width: number
  color: string
  style: 'solid' | 'dashed' | 'double'
}

export interface CenteringOptions {
  enabled: boolean
  position: 'center' | 'auto' | 'custom'
  customX?: number
  customY?: number
}

export interface BatchJob {
  id: string
  images: ProcessedImage[]
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress: number
  totalImages: number
  completedImages: number
  failedImages: number
  createdAt: Date
  completedAt?: Date
}