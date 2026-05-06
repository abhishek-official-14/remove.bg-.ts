'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/Button'
import { FiCalendar, FiClock } from 'react-icons/fi'

export default function BlogPage() {
  const posts = [
    {
      id: 1,
      title: 'How AI is Revolutionizing Image Editing',
      excerpt: 'Discover how artificial intelligence is transforming the way we edit and enhance images...',
      date: '2024-01-15',
      readTime: '5 min read',
      category: 'AI Technology',
    },
    {
      id: 2,
      title: '10 Tips for Perfect Product Photography',
      excerpt: 'Learn professional techniques to capture stunning product photos that sell...',
      date: '2024-01-10',
      readTime: '8 min read',
      category: 'Photography',
    },
    {
      id: 3,
      title: 'The Future of E-commerce Visuals',
      excerpt: 'How AI background removal is changing online retail and boosting conversions...',
      date: '2024-01-05',
      readTime: '6 min read',
      category: 'E-commerce',
    },
  ]

  return (
    <>
      <Header />
      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold gradient-text mb-4">Blog</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Insights, tips, and updates from our team
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-dark-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
              >
                <div className="h-48 bg-gradient-to-br from-primary-500/20 to-primary-600/20" />
                
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-primary-500 mb-3">
                    <span>{post.category}</span>
                  </div>
                  
                  <h2 className="text-xl font-bold mb-2">
                    <Link href={`/blog/${post.id}`} className="hover:text-primary-500 transition-colors">
                      {post.title}
                    </Link>
                  </h2>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <FiCalendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FiClock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  <Link href={`/blog/${post.id}`}>
                    <Button variant="outline" className="w-full mt-4">
                      Read More →
                    </Button>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}