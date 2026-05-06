'use client'

class StorageService {
  private prefix = 'bgremover_'

  setItem(key: string, value: any): void {
    try {
      localStorage.setItem(`${this.prefix}${key}`, JSON.stringify(value))
    } catch (error) {
      console.error('Failed to save to localStorage:', error)
    }
  }

  getItem<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(`${this.prefix}${key}`)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('Failed to read from localStorage:', error)
      return null
    }
  }

  removeItem(key: string): void {
    try {
      localStorage.removeItem(`${this.prefix}${key}`)
    } catch (error) {
      console.error('Failed to remove from localStorage:', error)
    }
  }

  clear(): void {
    try {
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith(this.prefix)) {
          localStorage.removeItem(key)
        }
      })
    } catch (error) {
      console.error('Failed to clear localStorage:', error)
    }
  }

  saveImage(imageData: string, key: string): void {
    try {
      sessionStorage.setItem(`${this.prefix}${key}`, imageData)
    } catch (error) {
      console.error('Failed to save image to sessionStorage:', error)
    }
  }

  getImage(key: string): string | null {
    try {
      return sessionStorage.getItem(`${this.prefix}${key}`)
    } catch (error) {
      console.error('Failed to get image from sessionStorage:', error)
      return null
    }
  }

  removeImage(key: string): void {
    try {
      sessionStorage.removeItem(`${this.prefix}${key}`)
    } catch (error) {
      console.error('Failed to remove image from sessionStorage:', error)
    }
  }
}

export const storageService = new StorageService()