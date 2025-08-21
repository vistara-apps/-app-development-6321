import React from 'react'
import { cn } from '../lib/utils'

export function FormInput({ 
  label, 
  error, 
  variant = 'default',
  className,
  ...props 
}) {
  const isTextarea = variant === 'textarea'
  const Component = isTextarea ? 'textarea' : 'input'

  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <Component
        className={cn(
          'w-full px-3 py-2 border border-gray-300 rounded-md bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors',
          isTextarea && 'resize-vertical min-h-[120px]',
          error && 'border-red-500 focus:ring-red-500',
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  )
}