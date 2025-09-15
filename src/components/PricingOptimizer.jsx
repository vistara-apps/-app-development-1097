import React, { useState, useEffect } from 'react'
import { TrendingUp, Brain, DollarSign } from 'lucide-react'

function PricingOptimizer({ contentData, onPriceUpdate }) {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [recommendation, setRecommendation] = useState(null)
  const [factors, setFactors] = useState([])

  // Mock AI pricing analysis
  const analyzePricing = async () => {
    setIsAnalyzing(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Mock pricing logic based on content type and market data
    const basePrice = {
      image: 15,
      audio: 25,
      video: 45,
      document: 12
    }
    
    const contentTypePrice = basePrice[contentData.type] || 20
    const qualityMultiplier = Math.random() * 0.5 + 0.75 // 0.75-1.25
    const demandMultiplier = Math.random() * 0.4 + 0.8 // 0.8-1.2
    
    const recommendedPrice = Math.round(contentTypePrice * qualityMultiplier * demandMultiplier * 100) / 100
    
    const mockFactors = [
      {
        factor: 'Content Type',
        impact: 'High',
        description: `${contentData.type} content typically sells for $${basePrice[contentData.type] || 20}`
      },
      {
        factor: 'Market Demand',
        impact: demandMultiplier > 1 ? 'Positive' : 'Neutral',
        description: `Current demand for this type of content is ${demandMultiplier > 1 ? 'above' : 'at'} average`
      },
      {
        factor: 'Quality Score',
        impact: qualityMultiplier > 1 ? 'Positive' : 'Neutral',
        description: `Based on title and description analysis`
      },
      {
        factor: 'Competitive Analysis',
        impact: 'Neutral',
        description: 'Similar content ranges from $12-$50'
      }
    ]
    
    setRecommendation({
      price: recommendedPrice,
      confidence: Math.round(Math.random() * 20 + 75), // 75-95%
      range: {
        min: Math.round((recommendedPrice * 0.8) * 100) / 100,
        max: Math.round((recommendedPrice * 1.2) * 100) / 100
      }
    })
    setFactors(mockFactors)
    setIsAnalyzing(false)
    
    if (onPriceUpdate) {
      onPriceUpdate(recommendedPrice)
    }
  }

  useEffect(() => {
    if (contentData.title && contentData.type) {
      analyzePricing()
    }
  }, [contentData.title, contentData.type])

  const handleAcceptPrice = () => {
    if (recommendation && onPriceUpdate) {
      onPriceUpdate(recommendation.price)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Brain className="h-5 w-5 text-primary" />
          <span className="font-medium text-text">AI Price Recommendation</span>
        </div>
        {!isAnalyzing && recommendation && (
          <button
            onClick={analyzePricing}
            className="text-sm text-primary hover:text-primary/80 font-medium"
          >
            Re-analyze
          </button>
        )}
      </div>

      {isAnalyzing ? (
        <div className="border border-gray-200 rounded-lg p-6 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-primary border-t-transparent"></div>
            <span className="text-text">Analyzing market data and content factors...</span>
          </div>
          <div className="space-y-2">
            <div className="h-2 bg-gray-100 rounded overflow-hidden">
              <div className="h-full bg-primary rounded animate-pulse" style={{ width: '60%' }}></div>
            </div>
            <p className="text-sm text-muted">This may take a few moments</p>
          </div>
        </div>
      ) : recommendation ? (
        <div className="border border-green-200 bg-green-50 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-6 w-6 text-green-600" />
                <span className="text-2xl font-bold text-green-600">
                  ${recommendation.price}
                </span>
                <span className="text-sm text-green-600 bg-green-100 px-2 py-1 rounded">
                  {recommendation.confidence}% confidence
                </span>
              </div>
              <p className="text-sm text-muted">
                Suggested range: ${recommendation.range.min} - ${recommendation.range.max}
              </p>
            </div>
            <button
              onClick={handleAcceptPrice}
              className="btn-primary text-sm px-4 py-2"
            >
              Use This Price
            </button>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-text">Pricing Factors</h4>
            <div className="grid gap-3">
              {factors.map((factor, index) => (
                <div key={index} className="flex items-start space-x-3 text-sm">
                  <TrendingUp className={`h-4 w-4 mt-0.5 ${
                    factor.impact === 'Positive' ? 'text-green-600' :
                    factor.impact === 'High' ? 'text-blue-600' : 'text-gray-600'
                  }`} />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-text">{factor.factor}</span>
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        factor.impact === 'Positive' ? 'bg-green-100 text-green-700' :
                        factor.impact === 'High' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {factor.impact}
                      </span>
                    </div>
                    <p className="text-muted">{factor.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="border border-gray-200 rounded-lg p-6 text-center space-y-2">
          <Brain className="h-8 w-8 text-gray-400 mx-auto" />
          <p className="text-muted">Add a title and select content type to get pricing recommendations</p>
        </div>
      )}
    </div>
  )
}

export default PricingOptimizer