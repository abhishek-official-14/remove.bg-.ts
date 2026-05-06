'use client'

import { useCallback } from 'react'

export function useClipboard() {
  const copyToClipboard = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch (error) {
      console.error('Failed to copy:', error)
      return false
    }
  }, [])

  const pasteFromClipboard = useCallback(async (): Promise<File | null> => {
    try {
      const clipboardItems = await navigator.clipboard.read()
      
      for (const clipboardItem of clipboardItems) {
        const imageTypes = clipboardItem.types.filter(type => type.startsWith('image/'))
        
        for (const type of imageTypes) {
          const blob = await clipboardItem.getType(type)
          if (blob) {
            const file = new File([blob], `pasted-image.${type.split('/')[1]}`, { type })
            return file
          }
        }
      }
      return null
    } catch (error) {
      console.error('Failed to paste:', error)
      return null
    }
  }, [])

  return {
    copyToClipboard,
    pasteFromClipboard,
  }
}