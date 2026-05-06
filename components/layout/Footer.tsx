'use client'

import Link from 'next/link'
import { FiTwitter, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export function Footer() {
  return (
    <footer className="bg-white dark:bg-dark-200 border-t border-gray-200 dark:border-dark-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold gradient-text mb-4">AI Background Remover</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Remove image backgrounds instantly with our advanced AI technology.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/features" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">Features</Link></li>
              <li><Link href="/pricing" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">Pricing</Link></li>
              <li><Link href="/api" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">API</Link></li>
              <li><Link href="/changelog" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">Changelog</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/blog" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">Blog</Link></li>
              <li><Link href="/docs" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">Documentation</Link></li>
              <li><Link href="/support" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">Support</Link></li>
              <li><Link href="/faq" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">FAQ</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">Terms of Service</Link></li>
              <li><Link href="/cookies" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 dark:border-dark-100 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © 2024 AI Background Remover. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">
              <FiTwitter className="w-5 h-5" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">
              <FiGithub className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">
              <FiLinkedin className="w-5 h-5" />
            </a>
            <a href="mailto:contact@bgremover.com" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">
              <FiMail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}