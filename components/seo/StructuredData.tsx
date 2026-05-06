'use client'

import Script from 'next/script'

interface StructuredDataProps {
  type: 'WebApplication' | 'SoftwareApplication' | 'Product'
  data: any
}

export function StructuredData({ type, data }: StructuredDataProps) {
  const getStructuredData = () => {
    const baseData = {
      '@context': 'https://schema.org',
      '@type': type,
      name: 'AI Background Remover',
      description: 'Professional AI-powered background removal tool for images',
      applicationCategory: 'Multimedia',
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      ...data,
    }

    return JSON.stringify(baseData)
  }

  return (
    <Script id="structured-data" type="application/ld+json">
      {getStructuredData()}
    </Script>
  )
}