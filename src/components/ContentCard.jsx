import React from 'react'
import { useApp } from '../context/AppContext'
import { Play, Download, Eye, DollarSign, Users } from 'lucide-react'
import { formatPrice, formatNumber } from '../utils/format'

function ContentCard({ content, variant = 'preview' }) {
  const { state } = useApp()
  const creator = state.creators.find(c => c.creatorId === content.creatorId)

  const handlePurchase = () => {
    // Mock purchase functionality
    console.log(`Purchasing ${content.title} for ${formatPrice(content.price)}`)
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video':
        return <Play className="h-4 w-4" />
      case 'audio':
        return <Play className="h-4 w-4" />
      default:
        return <Download className="h-4 w-4" />
    }
  }

  return (
    <div className="card overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4">
        <img
          src={content.thumbnailUrl}
          alt={content.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
        />
      </div>
      
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-text line-clamp-2 leading-tight">
            {content.title}
          </h3>
          <p className="text-sm text-muted mt-1 line-clamp-2">
            {content.description}
          </p>
        </div>

        {variant === 'purchase' && creator && (
          <div className="flex items-center space-x-2">
            <img
              src={creator.profilePictureUrl}
              alt={creator.displayName}
              className="w-6 h-6 rounded-full"
            />
            <span className="text-sm text-muted">{creator.displayName}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4 text-muted">
            <div className="flex items-center space-x-1">
              <Eye className="h-4 w-4" />
              <span>{formatNumber(content.totalSales * 10)}</span>
            </div>
            {content.totalSales > 0 && (
              <div className="flex items-center space-x-1">
                <DollarSign className="h-4 w-4" />
                <span>{content.totalSales}</span>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-1 text-muted">
            {getTypeIcon(content.type)}
            <span className="capitalize">{content.type}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-text">
            {formatPrice(content.price)}
          </span>
          
          {variant === 'purchase' ? (
            <button
              onClick={handlePurchase}
              className="btn-primary text-sm px-4 py-2"
            >
              Buy Now
            </button>
          ) : (
            <div className="text-sm text-muted">
              {formatNumber(content.totalSales)} sales
            </div>
          )}
        </div>

        {content.revenueShareSettings?.enabled && (
          <div className="flex items-center space-x-1 text-sm text-accent">
            <Users className="h-4 w-4" />
            <span>Collaboration</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default ContentCard