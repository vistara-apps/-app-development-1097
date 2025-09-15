import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload as UploadIcon, Image, Video, Music, FileText, Sparkles, AlertCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Upload() {
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '',
    price: '',
    tags: '',
    licenseTerms: 'Personal use only',
    file: null,
    thumbnail: null,
    revenueShareEnabled: false,
    collaborators: []
  })
  const [suggestedPrice, setSuggestedPrice] = useState(null)
  const [isGeneratingPrice, setIsGeneratingPrice] = useState(false)

  const contentTypes = [
    { id: 'course', name: 'Online Course', icon: FileText, description: 'Educational content and tutorials' },
    { id: 'design', name: 'Design Assets', icon: Image, description: 'UI kits, templates, graphics' },
    { id: 'artwork', name: 'Digital Art', icon: Image, description: 'Illustrations, photos, artwork' },
    { id: 'video', name: 'Video Content', icon: Video, description: 'Videos, animations, clips' },
    { id: 'music', name: 'Audio & Music', icon: Music, description: 'Music tracks, sound effects' }
  ]

  const licenseOptions = [
    'Personal use only',
    'Personal and commercial use',
    'Commercial use allowed',
    'Extended commercial license',
    'Custom licensing terms'
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const generatePriceRecommendation = async () => {
    setIsGeneratingPrice(true)
    
    // Simulate AI price generation
    setTimeout(() => {
      const basePrice = Math.random() * 50 + 10 // $10-60 range
      const factors = {
        course: 1.5,
        design: 1.2,
        artwork: 1.0,
        video: 1.3,
        music: 0.8
      }
      
      const adjustedPrice = basePrice * (factors[formData.type] || 1)
      setSuggestedPrice(Math.round(adjustedPrice * 100) / 100)
      setIsGeneratingPrice(false)
    }, 2000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Create new content item
    const newContent = {
      contentId: `content-${Date.now()}`,
      creatorId: state.creators.find(c => c.userId === state.user?.id)?.creatorId || 'creator-1',
      title: formData.title,
      description: formData.description,
      type: formData.type,
      price: parseFloat(formData.price),
      licenseTerms: formData.licenseTerms,
      creationDate: new Date().toISOString().split('T')[0],
      totalSales: 0,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
      rating: 0,
      reviews: 0,
      thumbnailUrl: 'https://images.unsplash.com/photo-1607706189992-eae578626c86?w=400&h=300&fit=crop',
      fileUrl: 'https://example.com/content/new-upload'
    }

    dispatch({ type: 'ADD_CONTENT_ITEM', payload: newContent })
    navigate('/dashboard')
  }

  if (!state.user) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-bold text-text mb-4">Upload Content</h1>
        <p className="text-muted mb-8">Please sign in to upload content</p>
        <button className="btn-primary">Sign In</button>
      </div>
    )
  }

  return (
    <div className="container py-8 max-w-4xl">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-text">Upload New Content</h1>
          <p className="text-muted">Share your creativity with the world and start earning</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center space-x-4">
          {[1, 2, 3].map((stepNumber) => (
            <div key={stepNumber} className="flex items-center space-x-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= stepNumber 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-200 text-muted'
              }`}>
                {stepNumber}
              </div>
              <span className={`text-sm ${step >= stepNumber ? 'text-text' : 'text-muted'}`}>
                {stepNumber === 1 && 'Content Type'}
                {stepNumber === 2 && 'Details'}
                {stepNumber === 3 && 'Pricing'}
              </span>
              {stepNumber < 3 && (
                <div className={`w-8 h-0.5 ${step > stepNumber ? 'bg-primary' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Step 1: Content Type */}
          {step === 1 && (
            <div className="card space-y-6">
              <h2 className="text-xl font-semibold text-text">Choose Content Type</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contentTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => handleInputChange('type', type.id)}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      formData.type === type.id
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <type.icon className={`w-6 h-6 mt-1 ${
                        formData.type === type.id ? 'text-primary' : 'text-muted'
                      }`} />
                      <div>
                        <h3 className="font-medium text-text">{type.name}</h3>
                        <p className="text-sm text-muted mt-1">{type.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={!formData.type}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next Step
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Content Details */}
          {step === 2 && (
            <div className="card space-y-6">
              <h2 className="text-xl font-semibold text-text">Content Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Enter a compelling title for your content"
                    className="input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">Description *</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Describe what your content offers and what makes it valuable"
                    rows={4}
                    className="textarea"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">Tags</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => handleInputChange('tags', e.target.value)}
                    placeholder="Enter tags separated by commas (e.g., AI, Art, Tutorial)"
                    className="input"
                  />
                  <p className="text-xs text-muted mt-1">Help others discover your content with relevant tags</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">License Terms</label>
                  <select
                    value={formData.licenseTerms}
                    onChange={(e) => handleInputChange('licenseTerms', e.target.value)}
                    className="input"
                  >
                    {licenseOptions.map((license) => (
                      <option key={license} value={license}>{license}</option>
                    ))}
                  </select>
                </div>

                {/* File Upload Placeholders */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">Content File *</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                      <UploadIcon className="w-8 h-8 text-muted mx-auto mb-2" />
                      <p className="text-sm text-muted">Click to upload your content file</p>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">Thumbnail</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                      <Image className="w-8 h-8 text-muted mx-auto mb-2" />
                      <p className="text-sm text-muted">Upload a preview image</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-secondary"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  disabled={!formData.title || !formData.description}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next Step
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Pricing */}
          {step === 3 && (
            <div className="card space-y-6">
              <h2 className="text-xl font-semibold text-text">Pricing & Revenue</h2>
              
              <div className="space-y-6">
                {/* AI Price Recommendation */}
                <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-5 h-5 text-primary" />
                      <h3 className="font-medium text-text">AI Price Optimization</h3>
                    </div>
                    <button
                      type="button"
                      onClick={generatePriceRecommendation}
                      disabled={isGeneratingPrice}
                      className="btn-secondary text-sm"
                    >
                      {isGeneratingPrice ? 'Analyzing...' : 'Get Suggestion'}
                    </button>
                  </div>
                  {suggestedPrice && (
                    <div className="bg-white rounded-md p-3 border border-primary/20">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted">Recommended price:</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-primary">${suggestedPrice}</span>
                          <button
                            type="button"
                            onClick={() => handleInputChange('price', suggestedPrice.toString())}
                            className="text-xs text-primary hover:underline"
                          >
                            Use this price
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-muted mt-1">
                        Based on similar {formData.type} content and market trends
                      </p>
                    </div>
                  )}
                </div>

                {/* Manual Pricing */}
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Price (USD) *</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted">$</span>
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => handleInputChange('price', e.target.value)}
                      placeholder="0.00"
                      className="input pl-8"
                      required
                    />
                  </div>
                </div>

                {/* Revenue Sharing */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="revenueShare"
                      checked={formData.revenueShareEnabled}
                      onChange={(e) => handleInputChange('revenueShareEnabled', e.target.checked)}
                      className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                    />
                    <label htmlFor="revenueShare" className="text-sm font-medium text-text">
                      Enable revenue sharing for future collaborations
                    </label>
                  </div>
                  
                  {formData.revenueShareEnabled && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-start space-x-2">
                        <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div className="text-sm text-blue-800">
                          <p className="font-medium mb-1">Revenue Sharing Enabled</p>
                          <p>Other creators can remix this content and automatically share revenue based on contribution percentages.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-secondary"
                >
                  Previous
                </button>
                <button
                  type="submit"
                  disabled={!formData.price}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Publish Content
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}