export const seoConfig = {
  defaultTitle: 'AI Background Remover - Remove Image Backgrounds Instantly',
  defaultDescription: 'Professional AI-powered background removal tool. Perfect for e-commerce, photography, and design. Get perfect results in seconds.',
  defaultKeywords: 'background remover, remove background, AI background removal, transparent background, image editing, photo editor',
  siteUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://bgremover.com',
  
  openGraph: {
    type: 'website',
    locale: 'en_US',
    site_name: 'AI Background Remover',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AI Background Remover',
      },
    ],
  },
  
  twitter: {
    handle: '@bgremover',
    site: '@bgremover',
    cardType: 'summary_large_image',
  },
  
  additionalMetaTags: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1, maximum-scale=1',
    },
    {
      name: 'apple-mobile-web-app-capable',
      content: 'yes',
    },
    {
      name: 'theme-color',
      content: '#3b82f6',
    },
  ],
  
  additionalLinkTags: [
    {
      rel: 'icon',
      href: '/favicon.ico',
    },
    {
      rel: 'apple-touch-icon',
      href: '/apple-touch-icon.png',
      sizes: '180x180',
    },
    {
      rel: 'manifest',
      href: '/site.webmanifest',
    },
  ],
}