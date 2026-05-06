export interface APIResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
  statusCode?: number
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface ImageProcessingRequest {
  imageUrl?: string
  imageBase64?: string
  imageFile?: File
  options?: {
    backgroundType?: 'transparent' | 'color' | 'gradient' | 'blur'
    backgroundColor?: string
    resize?: {
      width: number
      height: number
      maintainAspectRatio: boolean
    }
    quality?: number
    format?: 'png' | 'jpg' | 'webp'
  }
}

export interface ImageProcessingResponse {
  processedImageUrl: string
  processedImageBase64?: string
  width: number
  height: number
  creditsUsed: number
  processingTime: number
}

export interface BatchProcessingRequest {
  images: ImageProcessingRequest[]
  options?: ImageProcessingRequest['options']
}

export interface BatchProcessingResponse {
  results: ImageProcessingResponse[]
  totalCreditsUsed: number
  totalTime: number
  failedCount?: number
}

export interface CreditCheckResponse {
  available: boolean
  currentCredits: number
  requiredCredits: number
  plan: 'free' | 'basic' | 'pro' | 'enterprise'
}

export interface AuthResponse {
  user: {
    id: string
    email: string
    name: string
    credits: number
    plan: string
  }
  token?: string
}
Missing Workers