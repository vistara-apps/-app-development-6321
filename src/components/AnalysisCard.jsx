import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, AlertCircle, XCircle, TrendingUp } from 'lucide-react'

const scoreIcons = {
  excellent: CheckCircle,
  good: TrendingUp,
  needs_improvement: AlertCircle,
  poor: XCircle,
}

const scoreColors = {
  excellent: 'text-green-500',
  good: 'text-blue-500',
  needs_improvement: 'text-yellow-500',
  poor: 'text-red-500',
}

export function AnalysisCard({ 
  title, 
  score, 
  scoreLevel, 
  recommendations = [],
  original,
  suggestion 
}) {
  const Icon = scoreIcons[scoreLevel] || AlertCircle
  const colorClass = scoreColors[scoreLevel] || 'text-gray-500'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface rounded-lg p-6 shadow-card border border-gray-100"
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-heading text-text-primary">{title}</h3>
        <div className="flex items-center space-x-2">
          <Icon className={cn('w-5 h-5', colorClass)} />
          <span className={cn('text-sm font-medium', colorClass)}>
            {score}/100
          </span>
        </div>
      </div>

      {original && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-text-secondary mb-2">Original:</h4>
          <p className="text-sm text-text-primary bg-gray-50 p-3 rounded-md">
            {original}
          </p>
        </div>
      )}

      {suggestion && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-text-secondary mb-2">Suggested:</h4>
          <p className="text-sm text-text-primary bg-accent/10 p-3 rounded-md border border-accent/20">
            {suggestion}
          </p>
        </div>
      )}

      {recommendations.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-text-secondary mb-2">Recommendations:</h4>
          <ul className="space-y-2">
            {recommendations.map((rec, index) => (
              <li key={index} className="text-sm text-text-primary flex items-start">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                {rec}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  )
}