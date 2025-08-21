import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function analyzeEmailContent(emailData) {
  try {
    const prompt = `
    Analyze the following email content for a tech company and provide optimization suggestions:

    Subject Line: ${emailData.subjectLine}
    Preheader: ${emailData.preheaderText || 'None provided'}
    Body Content: ${emailData.bodyContent}
    Call-to-Action: ${emailData.ctaText || 'None provided'}

    Please analyze and provide:
    1. Subject line optimization (score 0-100 and suggestions)
    2. Preheader optimization (score 0-100 and suggestions)
    3. CTA effectiveness (score 0-100 and suggestions)
    4. Brand voice consistency (score 0-100 and feedback)
    5. Visual hierarchy recommendations

    Return the response as JSON with the following structure:
    {
      "subjectLine": {
        "score": number,
        "scoreLevel": "excellent|good|needs_improvement|poor",
        "suggestions": ["suggestion1", "suggestion2"],
        "optimized": "optimized subject line"
      },
      "preheader": {
        "score": number,
        "scoreLevel": "excellent|good|needs_improvement|poor",
        "suggestions": ["suggestion1", "suggestion2"],
        "optimized": "optimized preheader"
      },
      "cta": {
        "score": number,
        "scoreLevel": "excellent|good|needs_improvement|poor",
        "suggestions": ["suggestion1", "suggestion2"],
        "optimized": "optimized CTA"
      },
      "brandVoice": {
        "score": number,
        "scoreLevel": "excellent|good|needs_improvement|poor",
        "feedback": ["feedback1", "feedback2"]
      },
      "visualHierarchy": {
        "score": number,
        "scoreLevel": "excellent|good|needs_improvement|poor",
        "recommendations": ["recommendation1", "recommendation2"]
      }
    }
    `

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert email marketing analyst specializing in tech company communications. Provide detailed, actionable feedback to improve email performance.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
    })

    const response = completion.choices[0].message.content
    
    // Try to parse JSON response
    try {
      return JSON.parse(response)
    } catch {
      // Fallback if response isn't JSON
      return {
        subjectLine: {
          score: 75,
          scoreLevel: 'good',
          suggestions: ['Make it more specific', 'Add urgency'],
          optimized: emailData.subjectLine
        },
        preheader: {
          score: 70,
          scoreLevel: 'good',
          suggestions: ['Complement the subject line', 'Add value proposition'],
          optimized: 'Discover how to boost your conversions'
        },
        cta: {
          score: 80,
          scoreLevel: 'good',
          suggestions: ['Use action verbs', 'Create urgency'],
          optimized: 'Get Started Now'
        },
        brandVoice: {
          score: 85,
          scoreLevel: 'excellent',
          feedback: ['Tone is professional', 'Matches tech industry standards']
        },
        visualHierarchy: {
          score: 75,
          scoreLevel: 'good',
          recommendations: ['Use larger headers', 'Add more white space']
        }
      }
    }
  } catch (error) {
    console.error('OpenAI API Error:', error)
    throw new Error('Failed to analyze email content')
  }
}