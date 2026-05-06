'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/utils/helpers'

interface AdBannerProps {
  position?: 'top' | 'sidebar' | 'inline'
  className?: string
}

export function AdBanner({ position = 'inline', className }: AdBannerProps) {
  const [showAd, setShowAd] = useState(true)

  useEffect(() => {
    // Check if user has ad blocker
    const checkAdBlocker = async () => {
      try {
        await fetch('/api/ads/test', { method: 'HEAD' })
        setShowAd(true)
      } catch {
        setShowAd(false)
      }
    }
    checkAdBlocker()
  }, [])

  if (!showAd) {
    return (
      <div className={cn('p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-center', className)}>
        <p className="text-sm text-yellow-800 dark:text-yellow-400">
          Please disable your ad blocker to support our free service
        </p>
      </div>
    )
  }

  const adStyles = {
    top: 'w-full h-[90px]',
    sidebar: 'w-[300px] h-[600px]',
    inline: 'w-full h-[250px]',
  }

  return (
    <div className={cn('ad-container bg-gray-100 dark:bg-dark-100 rounded-lg overflow-hidden', adStyles[position], className)}>
      {/* Google AdSense or other ad networks */}
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-xxxxxxxxxxxxxx"
        data-ad-slot="xxxxxxxxxx"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: '(adsbygoogle = window.adsbygoogle || []).push({})',
        }}
      />
    </div>
  )
}
Missing Context