import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Mail, 
  Loader2, 
  AlertCircle,
  CheckCircle,
  ArrowRight 
} from 'lucide-react'
import { Button } from '../components/Button'
import { FormInput } from '../components/FormInput'
import { AnalysisCard } from '../components/AnalysisCard'
import { analyzeEmailContent } from '../lib/openai'

export function AnalysisPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResults, setAnalysisResults] = useState(null)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    subjectLine: '',
    preheaderText: '',
    bodyContent: '',
    ctaText: '',
    companyName: '',
    targetAudience: ''
  })

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleAnalyze = async () => {
    if (!formData.subjectLine || !formData.bodyContent) {
      setError('Subject line and body content are required')
      return
    }

    setIsAnalyzing(true)
    setError('')
    
    try {
      const results = await analyzeEmailContent(formData)
      setAnalysisResults(results)
    } catch (err) {
      setError('Failed to analyze email. Please try again.')
      console.error(err)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleReset = () => {
    setFormData({
      subjectLine: '',
      preheaderText: '',
      bodyContent: '',
      ctaText: '',
      companyName: '',
      targetAudience: ''
    })
    setAnalysisResults(null)
    setError('')
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-display text-text-primary mb-4">Email Analysis</h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Get AI-powered optimization suggestions for your email campaigns
          </p>
        </div>

        {!analysisResults ? (
          /* Analysis Form */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto bg-surface rounded-lg shadow-card border border-gray-100 p-8"
          >
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-heading text-text-primary">Email Details</h2>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md flex items-center">
                <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
                <span className="text-red-700">{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <FormInput
                label="Company Name (Optional)"
                placeholder="e.g., TechCorp Inc."
                value={formData.companyName}
                onChange={(e) => handleInputChange('companyName', e.target.value)}
              />
              <FormInput
                label="Target Audience (Optional)"
                placeholder="e.g., B2B decision makers"
                value={formData.targetAudience}
                onChange={(e) => handleInputChange('targetAudience', e.target.value)}
              />
            </div>

            <div className="space-y-6 mb-8">
              <FormInput
                label="Subject Line *"
                placeholder="Enter your email subject line"
                value={formData.subjectLine}
                onChange={(e) => handleInputChange('subjectLine', e.target.value)}
              />

              <FormInput
                label="Preheader Text"
                placeholder="Preview text that appears after the subject line"
                value={formData.preheaderText}
                onChange={(e) => handleInputChange('preheaderText', e.target.value)}
              />

              <FormInput
                label="Email Body Content *"
                variant="textarea"
                placeholder="Paste your email content here..."
                value={formData.bodyContent}
                onChange={(e) => handleInputChange('bodyContent', e.target.value)}
                className="min-h-[200px]"
              />

              <FormInput
                label="Call-to-Action Text"
                placeholder="e.g., Get Started, Learn More, Download Now"
                value={formData.ctaText}
                onChange={(e) => handleInputChange('ctaText', e.target.value)}
              />
            </div>

            <div className="flex justify-center">
              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !formData.subjectLine || !formData.bodyContent}
                size="lg"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    Analyze Email
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        ) : (
          /* Analysis Results */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Results Header */}
            <div className="bg-surface rounded-lg shadow-card border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <CheckCircle className="w-8 h-8 text-green-500 mr-3" />
                  <div>
                    <h2 className="text-heading text-text-primary">Analysis Complete</h2>
                    <p className="text-text-secondary">
                      Here are your optimization recommendations
                    </p>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <Button variant="secondary" onClick={handleReset}>
                    New Analysis
                  </Button>
                  <Button>
                    Export Results
                  </Button>
                </div>
              </div>
            </div>

            {/* Analysis Cards */}
            <div className="grid gap-6 lg:grid-cols-2">
              {analysisResults.subjectLine && (
                <AnalysisCard
                  title="Subject Line Optimization"
                  score={analysisResults.subjectLine.score}
                  scoreLevel={analysisResults.subjectLine.scoreLevel}
                  recommendations={analysisResults.subjectLine.suggestions}
                  original={formData.subjectLine}
                  suggestion={analysisResults.subjectLine.optimized}
                />
              )}

              {analysisResults.preheader && (
                <AnalysisCard
                  title="Preheader Optimization"
                  score={analysisResults.preheader.score}
                  scoreLevel={analysisResults.preheader.scoreLevel}
                  recommendations={analysisResults.preheader.suggestions}
                  original={formData.preheaderText || 'None provided'}
                  suggestion={analysisResults.preheader.optimized}
                />
              )}

              {analysisResults.cta && (
                <AnalysisCard
                  title="Call-to-Action Analysis"
                  score={analysisResults.cta.score}
                  scoreLevel={analysisResults.cta.scoreLevel}
                  recommendations={analysisResults.cta.suggestions}
                  original={formData.ctaText || 'None provided'}
                  suggestion={analysisResults.cta.optimized}
                />
              )}

              {analysisResults.brandVoice && (
                <AnalysisCard
                  title="Brand Voice Consistency"
                  score={analysisResults.brandVoice.score}
                  scoreLevel={analysisResults.brandVoice.scoreLevel}
                  recommendations={analysisResults.brandVoice.feedback}
                />
              )}

              {analysisResults.visualHierarchy && (
                <div className="lg:col-span-2">
                  <AnalysisCard
                    title="Visual Hierarchy & Readability"
                    score={analysisResults.visualHierarchy.score}
                    scoreLevel={analysisResults.visualHierarchy.scoreLevel}
                    recommendations={analysisResults.visualHierarchy.recommendations}
                  />
                </div>
              )}
            </div>

            {/* Next Steps */}
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-8 text-center">
              <h3 className="text-heading text-text-primary mb-4">
                Ready to implement these improvements?
              </h3>
              <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
                Upgrade to Premium to get detailed implementation guides, A/B testing templates, 
                and ongoing optimization support.
              </p>
              <Button size="lg">
                Upgrade to Premium
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}