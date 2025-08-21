import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  BarChart3, 
  TrendingUp, 
  Mail, 
  Target,
  Eye,
  Calendar,
  ArrowRight
} from 'lucide-react'
import { Button } from '../components/Button'
import { Link } from 'react-router-dom'

export function DashboardPage() {
  const [timeRange, setTimeRange] = useState('30d')

  const stats = [
    {
      title: 'Emails Analyzed',
      value: '127',
      change: '+23%',
      trend: 'up',
      icon: Mail,
    },
    {
      title: 'Avg Open Rate Improvement',
      value: '34%',
      change: '+12%',
      trend: 'up',
      icon: Eye,
    },
    {
      title: 'Avg Click Rate Improvement',
      value: '28%',
      change: '+8%',
      trend: 'up',
      icon: Target,
    },
    {
      title: 'Overall Performance Score',
      value: '87',
      change: '+15%',
      trend: 'up',
      icon: TrendingUp,
    },
  ]

  const recentAnalyses = [
    {
      id: 1,
      subject: 'New Product Launch - Early Access',
      score: 92,
      date: '2024-01-15',
      status: 'optimized',
    },
    {
      id: 2,
      subject: 'Q4 Performance Update',
      score: 78,
      date: '2024-01-14',
      status: 'needs_review',
    },
    {
      id: 3,
      subject: 'Weekend Flash Sale - 50% Off',
      score: 85,
      date: '2024-01-13',
      status: 'optimized',
    },
    {
      id: 4,
      subject: 'Your Monthly Analytics Report',
      score: 71,
      date: '2024-01-12',
      status: 'needs_review',
    },
  ]

  const getStatusBadge = (status) => {
    const styles = {
      optimized: 'bg-green-100 text-green-800',
      needs_review: 'bg-yellow-100 text-yellow-800',
    }
    
    const labels = {
      optimized: 'Optimized',
      needs_review: 'Needs Review',
    }

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
        {labels[status]}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-display text-text-primary mb-2">Dashboard</h1>
            <p className="text-text-secondary">
              Track your email optimization performance and insights.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md bg-surface text-text-primary focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
            <Button asChild>
              <Link to="/analysis">
                <Mail className="w-4 h-4 mr-2" />
                New Analysis
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-surface rounded-lg p-6 shadow-card border border-gray-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-green-600 flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-1">
                  {stat.value}
                </h3>
                <p className="text-text-secondary text-sm">{stat.title}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Recent Analyses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-surface rounded-lg shadow-card border border-gray-100"
        >
          <div className="p-6 border-b border-gray-100">
            <div className="flex justify-between items-center">
              <h2 className="text-heading text-text-primary">Recent Analyses</h2>
              <Button variant="secondary" size="sm" asChild>
                <Link to="/analysis">
                  View All
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
          
          <div className="divide-y divide-gray-100">
            {recentAnalyses.map((analysis) => (
              <div key={analysis.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-text-primary mb-1">
                      {analysis.subject}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-text-secondary">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(analysis.date).toLocaleDateString()}
                      </span>
                      <span className="flex items-center">
                        <BarChart3 className="w-4 h-4 mr-1" />
                        Score: {analysis.score}/100
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    {getStatusBadge(analysis.status)}
                    <Button variant="secondary" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-100 text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-heading text-text-primary mb-2">Analyze New Email</h3>
            <p className="text-text-secondary text-sm mb-4">
              Get instant optimization suggestions for your latest campaign.
            </p>
            <Button variant="secondary" className="w-full" asChild>
              <Link to="/analysis">Start Analysis</Link>
            </Button>
          </div>

          <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-100 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-heading text-text-primary mb-2">View Performance</h3>
            <p className="text-text-secondary text-sm mb-4">
              Track your email optimization improvements over time.
            </p>
            <Button variant="secondary" className="w-full">
              Coming Soon
            </Button>
          </div>

          <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-100 text-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-heading text-text-primary mb-2">Brand Guidelines</h3>
            <p className="text-text-secondary text-sm mb-4">
              Set up your brand voice and style preferences.
            </p>
            <Button variant="secondary" className="w-full">
              Configure
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}