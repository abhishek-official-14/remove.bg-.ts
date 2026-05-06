'use client'

import { useEffect, useState } from 'react'
import { Modal } from './Modal'
import { Button } from './Button'

interface Shortcut {
  key: string
  ctrl?: boolean
  shift?: boolean
  alt?: boolean
  description: string
  action: () => void
}

interface KeyboardShortcutsProps {
  shortcuts: Shortcut[]
}

export function KeyboardShortcuts({ shortcuts }: KeyboardShortcutsProps) {
  const [showHelp, setShowHelp] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '?' && !showHelp) {
        e.preventDefault()
        setShowHelp(true)
        return
      }

      for (const shortcut of shortcuts) {
        const ctrlMatch = shortcut.ctrl ? e.ctrlKey : true
        const shiftMatch = shortcut.shift ? e.shiftKey : true
        const altMatch = shortcut.alt ? e.altKey : true
        const keyMatch = e.key.toLowerCase() === shortcut.key.toLowerCase()

        if (ctrlMatch && shiftMatch && altMatch && keyMatch) {
          e.preventDefault()
          shortcut.action()
          break
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [shortcuts, showHelp])

  return (
    <Modal isOpen={showHelp} onClose={() => setShowHelp(false)} title="Keyboard Shortcuts">
      <div className="space-y-3">
        {shortcuts.map((shortcut, index) => (
          <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-dark-100">
            <span className="text-sm">{shortcut.description}</span>
            <div className="flex gap-1">
              {shortcut.ctrl && <kbd className="px-2 py-1 bg-gray-100 dark:bg-dark-100 rounded text-xs font-mono">Ctrl</kbd>}
              {shortcut.shift && <kbd className="px-2 py-1 bg-gray-100 dark:bg-dark-100 rounded text-xs font-mono">Shift</kbd>}
              {shortcut.alt && <kbd className="px-2 py-1 bg-gray-100 dark:bg-dark-100 rounded text-xs font-mono">Alt</kbd>}
              <kbd className="px-2 py-1 bg-gray-100 dark:bg-dark-100 rounded text-xs font-mono">{shortcut.key}</kbd>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 text-center text-xs text-gray-500">
        Press <kbd className="px-2 py-1 bg-gray-100 dark:bg-dark-100 rounded">?</kbd> to show this help panel
      </div>
    </Modal>
  )
}