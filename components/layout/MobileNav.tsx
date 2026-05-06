'use client'

import { FiMenu } from 'react-icons/fi'
import { Button } from '@/components/ui/Button'

interface MobileNavProps {
  onMenuClick: () => void
}

export function MobileNav({ onMenuClick }: MobileNavProps) {
  return (
    <div className="lg:hidden fixed bottom-4 left-4 z-30">
      <Button
        onClick={onMenuClick}
        size="sm"
        className="rounded-full shadow-lg"
        icon={<FiMenu className="w-5 h-5" />}
      >
        Menu
      </Button>
    </div>
  )
}
Missing Feature Components