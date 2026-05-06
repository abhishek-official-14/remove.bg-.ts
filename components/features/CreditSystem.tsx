'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useAuth } from '@/contexts/AuthContext'
import { FiCreditCard, FiTrendingUp, FiAlertCircle } from 'react-icons/fi'
import Link from 'next/link'

export function CreditSystem() {
  const { user, updateCredits } = useAuth()
  const [creditsUsed, setCreditsUsed] = useState(0)
  const [remainingCredits, setRemainingCredits] = useState(user?.credits || 0)
  const [usagePercentage, setUsagePercentage] = useState(0)

  useEffect(() => {
    if (user) {
      const used = user.plan === 'free' ? 5 - user.credits : 100 - user.credits
      setCreditsUsed(used)
      setRemainingCredits(user.credits)
      const maxCredits = user.plan === 'free' ? 5 : user.plan === 'basic' ? 100 : 500
      setUsagePercentage((used / maxCredits) * 100)
    }
  }, [user])

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">My Credits</h3>
        <FiCreditCard className="w-5 h-5 text-primary-500" />
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span>Credits Used</span>
          <span>{creditsUsed} / {user?.plan === 'free' ? 5 : user?.plan === 'basic' ? 100 : 500}</span>
        </div>
        <ProgressBar value={usagePercentage} showLabel={false} />
      </div>
      
      <div className="text-center mb-4">
        <p className="text-3xl font-bold gradient-text">{remainingCredits}</p>
        <p className="text-sm text-gray-500">Remaining Credits</p>
      </div>
      
      {remainingCredits < 10 && remainingCredits > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-center gap-2 text-sm"
        >
          <FiAlertCircle className="w-4 h-4 text-yellow-500" />
          <span className="text-yellow-700 dark:text-yellow-400">Low on credits!</span>
        </motion.div>
      )}
      
      {remainingCredits === 0 && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-center">
          <p className="text-red-700 dark:text-red-400 text-sm mb-2">Out of credits!</p>
          <Link href="/pricing">
            <Button size="sm" className="w-full">Upgrade Now</Button>
          </Link>
        </div>
      )}
      
      <Link href="/pricing">
        <Button variant="outline" className="w-full" icon={<FiTrendingUp />}>
          Get More Credits
        </Button>
      </Link>
    </Card>
  )
}