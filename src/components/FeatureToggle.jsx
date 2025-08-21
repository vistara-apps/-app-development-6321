import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../lib/utils'

export function FeatureToggle({ 
  enabled, 
  onChange, 
  disabled = false,
  label,
  description 
}) {
  return (
    <div className={cn(
      'flex items-center justify-between p-4 bg-surface rounded-lg border',
      disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
    )}>
      <div className="flex-1">
        {label && (
          <h3 className="text-sm font-medium text-text-primary">{label}</h3>
        )}
        {description && (
          <p className="text-sm text-text-secondary mt-1">{description}</p>
        )}
      </div>
      
      <motion.button
        whileHover={!disabled ? { scale: 1.05 } : {}}
        whileTap={!disabled ? { scale: 0.95 } : {}}
        onClick={() => !disabled && onChange?.(!enabled)}
        className={cn(
          'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
          enabled ? 'bg-primary' : 'bg-gray-300',
          disabled && 'cursor-not-allowed'
        )}
        disabled={disabled}
      >
        <motion.span
          layout
          className={cn(
            'inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform',
            enabled ? 'translate-x-6' : 'translate-x-1'
          )}
        />
      </motion.button>
    </div>
  )
}