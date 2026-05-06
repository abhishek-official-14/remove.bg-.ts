'use client'

class APIService {
  private baseURL: string

  constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_API_URL || '/api'
  }

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    })

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`)
    }

    return response.json()
  }

  async uploadFile(endpoint: string, file: File): Promise<any> {
    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`)
    }

    return response.json()
  }

  async removeBackground(file: File): Promise<Blob> {
    const formData = new FormData()
    formData.append('image', file)

    const response = await fetch(`${this.baseURL}/remove-background`, {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      throw new Error('Background removal failed')
    }

    return response.blob()
  }

  async batchProcess(files: File[]): Promise<Blob> {
    const formData = new FormData()
    files.forEach(file => {
      formData.append('images', file)
    })

    const response = await fetch(`${this.baseURL}/batch-process`, {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      throw new Error('Batch processing failed')
    }

    return response.blob()
  }
}

export const apiService = new APIService()