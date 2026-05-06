import { create } from 'zustand'
import { ProcessedImage, ProcessingSettings, BatchJob } from '@/types/image'

interface ImageStore {
  images: ProcessedImage[]
  activeImage: ProcessedImage | null
  batchJobs: BatchJob[]
  isProcessing: boolean
  processingProgress: number
  
  addImage: (image: ProcessedImage) => void
  removeImage: (id: string) => void
  clearImages: () => void
  setActiveImage: (image: ProcessedImage | null) => void
  updateImage: (id: string, updates: Partial<ProcessedImage>) => void
  addBatchJob: (job: BatchJob) => void
  updateBatchJob: (id: string, updates: Partial<BatchJob>) => void
  setProcessingStatus: (isProcessing: boolean) => void
  setProcessingProgress: (progress: number) => void
}

export const useImageStore = create<ImageStore>((set) => ({
  images: [],
  activeImage: null,
  batchJobs: [],
  isProcessing: false,
  processingProgress: 0,

  addImage: (image) => set((state) => ({
    images: [...state.images, image]
  })),

  removeImage: (id) => set((state) => ({
    images: state.images.filter(img => img.id !== id)
  })),

  clearImages: () => set({ images: [] }),

  setActiveImage: (image) => set({ activeImage: image }),

  updateImage: (id, updates) => set((state) => ({
    images: state.images.map(img => 
      img.id === id ? { ...img, ...updates } : img
    )
  })),

  addBatchJob: (job) => set((state) => ({
    batchJobs: [...state.batchJobs, job]
  })),

  updateBatchJob: (id, updates) => set((state) => ({
    batchJobs: state.batchJobs.map(job =>
      job.id === id ? { ...job, ...updates } : job
    )
  })),

  setProcessingStatus: (isProcessing) => set({ isProcessing }),
  
  setProcessingProgress: (processingProgress) => set({ processingProgress }),
}))