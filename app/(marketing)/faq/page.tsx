'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FiChevronDown } from 'react-icons/fi'

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'How does the AI background remover work?',
      answer: 'Our AI uses advanced deep learning models trained on millions of images to accurately detect and separate foreground from background. It can handle complex edges including hair, fur, and semi-transparent objects with high precision.',
    },
    {
      question: 'Is my data private and secure?',
      answer: 'Yes! We take privacy seriously. All images are automatically deleted from our servers after 24 hours. You can also use privacy mode to process images locally without uploading to our servers.',
    },
    {
      question: 'What image formats are supported?',
      answer: 'We support all major image formats including JPG, PNG, WEBP, and HEIC. The output is provided as high-quality PNG with transparent background.',
    },
    {
      question: 'How many images can I process?',
      answer: 'Free users can process up to 5 images. Paid plans offer 100-500+ credits per month. Each credit allows you to process one image.',
    },
    {
      question: 'Can I process images in batch?',
      answer: 'Yes! Our Basic plan supports batch processing of up to 10 images, while Pro and Enterprise plans support 50+ images in a single batch.',
    },
    {
      question: 'What is the refund policy?',
      answer: 'We offer a 14-day money-back guarantee for all paid plans. If you are not satisfied, contact our support team for a full refund.',
    },
  ]

  return (
    <>
      <Header />
      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold gradient-text mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Find answers to common questions about our service
            </p>
          </motion.div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white dark:bg-dark-100 rounded-2xl overflow-hidden shadow-lg"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 flex justify-between items-center text-left"
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                  <FiChevronDown
                    className={`w-5 h-5 transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-4 text-gray-600 dark:text-gray-400"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}