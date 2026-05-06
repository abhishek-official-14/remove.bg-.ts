import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import sharp from 'sharp'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const formData = await request.formData()
    const image = formData.get('image') as File
    
    if (!image) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 })
    }
    
    // Convert image to buffer
    const bytes = await image.arrayBuffer()
    const buffer = Buffer.from(bytes)
    
    // Process with sharp (for demo - in production use actual AI service)
    const processedImage = await sharp(buffer)
      .png()
      .removeAlpha()
      .toBuffer()
    
    // In production, you would call an AI service like remove.bg API here
    // const response = await fetch('https://api.remove.bg/v1.0/removebg', {
    //   method: 'POST',
    //   headers: {
    //     'X-Api-Key': process.env.AI_SERVICE_API_KEY!,
    //   },
    //   body: formData,
    // })
    
    return new NextResponse(processedImage, {
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': 'attachment; filename="no-bg.png"',
      },
    })
  } catch (error) {
    console.error('Background removal error:', error)
    return NextResponse.json(
      { error: 'Failed to process image' },
      { status: 500 }
    )
  }
}
app/(marketing)/page.tsx
typescript
'use client'

import { motion } from 'framer-motion'
import { BackgroundRemoverDemo } from '@/components/features/BackgroundRemoverDemo'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { FiTrendingUp, FiShield, FiZap, FiUsers } from 'react-icons/fi'

export default function HomePage() {
  const features = [
    {
      icon: <FiZap className="w-8 h-8" />,
      title: 'Lightning Fast',
      description: 'Process images in seconds with our advanced AI technology',
    },
    {
      icon: <FiShield className="w-8 h-8" />,
      title: 'Privacy First',
      description: 'Your images are automatically deleted after processing',
    },
    {
      icon: <FiTrendingUp className="w-8 h-8" />,
      title: 'High Quality',
      description: 'Crisp edges, perfect for hair and fur with 99% accuracy',
    },
    {
      icon: <FiUsers className="w-8 h-8" />,
      title: 'Batch Processing',
      description: 'Process up to 50 images simultaneously',
    },
  ]
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 to-white dark:from-dark-200 dark:to-dark-300 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6 gradient-text">
              Remove Image Backgrounds
              <br />
              <span className="text-gray-900 dark:text-white">with AI Magic</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Professional background removal for e-commerce, photography, and design.
              Get perfect results in seconds.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/dashboard">
                <Button size="lg">Start Free Trial →</Button>
              </Link>
              <Link href="/pricing">
                <Button variant="outline" size="lg">View Pricing</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Demo Section */}
      <BackgroundRemoverDemo />
      
      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-dark-200">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Why Choose Us?</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              The most advanced AI background removal tool
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glassmorphism rounded-2xl p-6 text-center hover-glow"
              >
                <div className="text-primary-500 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}