'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Tabs } from '@/components/ui/Tabs'
import { ColorPicker } from '@/components/ui/ColorPicker'
import { Slider } from '@/components/ui/Slider'
import { Button } from '@/components/ui/Button'
import { useImageStore } from '@/store/imageStore'

export function EffectsPanel() {
  const [activeTab, setActiveTab] = useState('background')
  const [backgroundColor, setBackgroundColor] = useState('#ffffff')
  const [blurAmount, setBlurAmount] = useState(0)
  const [shadowEnabled, setShadowEnabled] = useState(false)
  const [shadowBlur, setShadowBlur] = useState(10)
  const [outlineEnabled, setOutlineEnabled] = useState(false)
  const [outlineColor, setOutlineColor] = useState('#000000')

  const tabs = [
    { id: 'background', label: 'Background' },
    { id: 'effects', label: 'Effects' },
    { id: 'adjust', label: 'Adjust' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glassmorphism rounded-2xl p-6"
    >
      <h3 className="text-xl font-semibold mb-4">Effects Panel</h3>
      
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      
      <div className="mt-6 space-y-6">
        {activeTab === 'background' && (
          <>
            <div>
              <label className="block text-sm font-medium mb-2">Background Color</label>
              <ColorPicker color={backgroundColor} onChange={setBackgroundColor} />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Blur Amount</label>
              <Slider
                value={blurAmount}
                onChange={setBlurAmount}
                min={0}
                max={50}
                step={1}
              />
            </div>
            
            <Button variant="outline" className="w-full">
              Apply Gradient
            </Button>
          </>
        )}
        
        {activeTab === 'effects' && (
          <>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Drop Shadow</label>
              <button
                onClick={() => setShadowEnabled(!shadowEnabled)}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  shadowEnabled ? 'bg-primary-500' : 'bg-gray-300 dark:bg-dark-100'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    shadowEnabled ? 'translate-x-5' : ''
                  }`}
                />
              </button>
            </div>
            
            {shadowEnabled && (
              <div>
                <label className="block text-sm font-medium mb-2">Shadow Blur</label>
                <Slider value={shadowBlur} onChange={setShadowBlur} min={0} max={50} />
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Outline</label>
              <button
                onClick={() => setOutlineEnabled(!outlineEnabled)}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  outlineEnabled ? 'bg-primary-500' : 'bg-gray-300 dark:bg-dark-100'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    outlineEnabled ? 'translate-x-5' : ''
                  }`}
                />
              </button>
            </div>
            
            {outlineEnabled && (
              <div>
                <label className="block text-sm font-medium mb-2">Outline Color</label>
                <ColorPicker color={outlineColor} onChange={setOutlineColor} />
              </div>
            )}
          </>
        )}
        
        {activeTab === 'adjust' && (
          <>
            <div>
              <label className="block text-sm font-medium mb-2">Brightness</label>
              <Slider defaultValue={100} min={0} max={200} />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Contrast</label>
              <Slider defaultValue={100} min={0} max={200} />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Saturation</label>
              <Slider defaultValue={100} min={0} max={200} />
            </div>
          </>
        )}
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-dark-100">
        <Button className="w-full">Apply Effects</Button>
      </div>
    </motion.div>
  )
}