import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Upload, FileText, Image, Music, Video, Zap, Users } from 'lucide-react'
import PricingOptimizer from '../components/PricingOptimizer'

function ContentUpload() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'image',
    price: 0,
    licenseTerms: 'Personal use only',
    revenueShare: false,
    file: null
  })
  const [dragActive, setDragActive] = useState(false)
  const [optimizedPrice, setOptimizedPrice] = useState(null)

  const contentTypes = [
    { id: 'image', label: 'Image/Art', icon: Image },
    { id: 'audio', label: 'Audio', icon: Music },
    { id: 'video', label: 'Video', icon: Video },
    { id: 'document', label: 'Document', icon: FileText },
  ]

  const licenseOptions = [
    'Personal use only',
    'Commercial use allowed',
    'Creative Commons',
    'Royalty-free',
    'Custom license'
  ]

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFormData(prev => ({ ...prev, file: e.dataTransfer.files[0] }))
    }
  }

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, file: e.target.files[0] }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newContent = {
      contentId: Date.now().toString(),
      creatorId: state.currentUser.creatorId,
      title: formData.title,
      description: formData.description,
      fileUrl: `content/${formData.file?.name || 'placeholder.file'}`,
      thumbnailUrl: 'https://images.unsplash.com/photo-1634926878768-2a5b3c42f139?w=400&h=300&fit=crop',
      type: formData.type,
      price: optimizedPrice || formData.price,
      licenseTerms: formData.licenseTerms,
      creationDate: new Date().toISOString().split('T')[0],
      totalSales: 0,
      revenueShareSettings: { enabled: formData.revenueShare }
    }

    dispatch({ type: 'ADD_CONTENT', payload: newContent })
    navigate('/dashboard')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text">Upload Content</h1>
        <p className="text-muted mt-2">
          Share your creativity with the world and start earning from your content.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* File Upload */}
        <div className="card">
          <h2 className="text-xl font-semibold text-text mb-4">Upload File</h2>
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200 ${
              dragActive ? 'border-primary bg-primary/5' : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {formData.file ? (
              <div className="space-y-2">
                <Upload className="h-12 w-12 text-primary mx-auto" />
                <p className="text-text font-medium">{formData.file.name}</p>
                <p className="text-sm text-muted">
                  {(formData.file.size / 1024 / 1024).toFixed(2)} MB
                </p>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, file: null }))}
                  className="text-sm text-primary hover:text-primary/80"
                >
                  Remove file
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                <div>
                  <p className="text-text font-medium">Drop your file here, or click to browse</p>
                  <p className="text-sm text-muted">Supports images, videos, audio, and documents</p>
                </div>
                <input
                  type="file"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                  accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
                />
                <label htmlFor="file-upload" className="btn-primary cursor-pointer">
                  Choose File
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Content Details */}
        <div className="card space-y-6">
          <h2 className="text-xl font-semibold text-text">Content Details</h2>
          
          <div>
            <label className="block text-sm font-medium text-text mb-2">Content Type</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {contentTypes.map((type) => (
                <label
                  key={type.id}
                  className={`flex items-center space-x-2 p-3 rounded-lg border cursor-pointer transition-colors duration-200 ${
                    formData.type === type.id
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="type"
                    value={type.id}
                    checked={formData.type === type.id}
                    onChange={handleInputChange}
                    className="hidden"
                  />
                  <type.icon className="h-5 w-5" />
                  <span className="font-medium">{type.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="title" className="block text-sm font-medium text-text mb-2">
              Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="input"
              placeholder="Give your content a catchy title"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-text mb-2">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              className="input resize-none"
              placeholder="Describe your content and what makes it valuable"
              required
            />
          </div>

          <div>
            <label htmlFor="licenseTerms" className="block text-sm font-medium text-text mb-2">
              License Terms
            </label>
            <select
              id="licenseTerms"
              name="licenseTerms"
              value={formData.licenseTerms}
              onChange={handleInputChange}
              className="input"
            >
              {licenseOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pricing */}
        <div className="card space-y-6">
          <div className="flex items-center space-x-2">
            <Zap className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold text-text">Smart Pricing</h2>
          </div>
          
          <PricingOptimizer
            contentData={{
              type: formData.type,
              title: formData.title,
              description: formData.description
            }}
            onPriceUpdate={setOptimizedPrice}
          />

          <div>
            <label htmlFor="price" className="block text-sm font-medium text-text mb-2">
              Manual Price Override
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted">$</span>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                className="input pl-8"
                placeholder="0.00"
              />
            </div>
            <p className="text-sm text-muted mt-1">
              Leave as 0 to use the AI-recommended price
            </p>
          </div>
        </div>

        {/* Collaboration Settings */}
        <div className="card space-y-6">
          <div className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold text-text">Collaboration Settings</h2>
          </div>
          
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="revenueShare"
              checked={formData.revenueShare}
              onChange={handleInputChange}
              className="w-4 h-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
            <div>
              <span className="font-medium text-text">Enable Revenue Sharing</span>
              <p className="text-sm text-muted">
                Allow other creators to remix this content with automatic revenue splits
              </p>
            </div>
          </label>
        </div>

        {/* Submit */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="submit"
            disabled={!formData.title || !formData.description || !formData.file}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex-1"
          >
            Publish Content
          </button>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default ContentUpload