export const siteConfig = {
  name: 'AI Background Remover',
  description: 'Remove image backgrounds instantly with AI. Professional background removal for e-commerce, photography, and design.',
  keywords: 'background remover, remove background, AI background removal, transparent background, image editing',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  ogImage: 'https://bgremover.com/og-image.jpg',
  author: 'AI Background Remover Team',
  links: {
    twitter: 'https://twitter.com/bgremover',
    github: 'https://github.com/bgremover',
  },
  pricing: {
    free: {
      credits: 5,
      price: 0,
    },
    basic: {
      credits: 100,
      price: 9.99,
    },
    pro: {
      credits: 500,
      price: 29.99,
    },
    enterprise: {
      credits: 'Unlimited',
      price: 99.99,
    },
  },
}