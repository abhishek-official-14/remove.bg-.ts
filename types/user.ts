export interface User {
  id: string
  email: string
  name: string
  image?: string
  credits: number
  plan: 'free' | 'basic' | 'pro' | 'enterprise'
  subscriptionStatus?: 'active' | 'canceled' | 'past_due'
  createdAt: Date
  updatedAt: Date
  settings: UserSettings
  history: ProcessingHistory[]
  favorites: FavoriteTemplate[]
}

export interface UserSettings {
  theme: 'light' | 'dark' | 'system'
  language: string
  autoDelete: boolean
  compressionEnabled: boolean
  defaultFormat: 'png' | 'webp' | 'jpg'
  privacyMode: boolean
  notifications: NotificationSettings
}

export interface NotificationSettings {
  email: boolean
  push: boolean
  processingComplete: boolean
  creditsLow: boolean
}

export interface ProcessingHistory {
  id: string
  originalImage: string
  processedImage: string
  timestamp: Date
  creditsUsed: number
  settings: any
}

export interface FavoriteTemplate {
  id: string
  name: string
  thumbnail: string
  settings: any
  createdAt: Date
}