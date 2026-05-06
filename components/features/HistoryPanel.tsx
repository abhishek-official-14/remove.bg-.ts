'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { FiDownload, FiTrash2, FiEye } from 'react-icons/fi'
import { formatDistanceToNow } from '@/utils/formatters'

interface HistoryItem {
  id: string
  originalImage: string
  processedImage: string
  timestamp: Date
  creditsUsed: number
}

export function HistoryPanel() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load history from localStorage or API
    const savedHistory = localStorage.getItem('processing_history')
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory))
    }
    setLoading(false)
  }, [])

  const handleDelete = (id: string) => {
    const updatedHistory = history.filter(item => item.id !== id)
    setHistory(updatedHistory)
    localStorage.setItem('processing_history', JSON.stringify(updatedHistory))
  }

  const handleDownload = (url: string) => {
    const link = document.createElement('a')
    link.href = url
    link.download = 'processed_image.png'
    link.click()
  }

  if (loading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/3"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Recent History</h3>
      
      {history.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No processing history yet</p>
          <p className="text-sm mt-2">Process your first image to see it here</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {history.slice(0, 10).map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-dark-100 rounded-lg"
            >
              <img
                src={item.processedImage}
                alt="Thumbnail"
                className="w-12 h-12 object-cover rounded"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  Processed {formatDistanceToNow(item.timestamp)} ago
                </p>
                <p className="text-xs text-gray-500">{item.creditsUsed} credit used</p>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => handleDownload(item.processedImage)}
                  className="p-1 hover:bg-gray-200 dark:hover:bg-dark-200 rounded transition-colors"
                  title="Download"
                >
                  <FiDownload className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-1 hover:bg-red-100 dark:hover:bg-red-900/20 rounded transition-colors text-red-500"
                  title="Delete"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      
      {history.length > 0 && (
        <div className="mt-4 pt-3 border-t border-gray-200 dark:border-dark-100">
          <Button variant="ghost" size="sm" className="w-full text-sm">
            View All History
          </Button>
        </div>
      )}
    </Card>
  )
}
Missing Hooks