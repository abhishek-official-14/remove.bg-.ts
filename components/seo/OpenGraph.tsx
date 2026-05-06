'use client'

import Head from 'next/head'

interface OpenGraphProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: 'website' | 'article' | 'product'
  siteName?: string
}

export function OpenGraph({
  title = 'AI Background Remover - Remove Image Backgrounds Instantly',
  description = 'Professional AI-powered background removal tool. Remove backgrounds from images instantly with perfect edge detection.',
  image = '/og-image.jpg',
  url = 'https://bgremover.com',
  type = 'website',
  siteName = 'AI Background Remover',
}: OpenGraphProps) {
  return (
    <Head>
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="en_US" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Additional Open Graph tags for better social sharing */}
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="AI Background Remover Preview" />
    </Head>
  )
}
Missing Shared Component